import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { loadSharp } from './utils/load-sharp.mjs'
import { hasFullImageText } from './ocr-localized-card-images-evidence.mjs'
import { withReviewLock } from './ocr-localized-card-images-visual.mjs'

const { values: args } = parseArgs({ options: {
	...Object.fromEntries(['config', 'canonical', 'localizations', 'input-dir', 'work-dir', 'run', 'jobs', 'budget', 'cards'].map(key => [key, { type: 'string' }])),
	execute: { type: 'boolean' },
} })
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'))
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const write = (file, value) => {
	fs.mkdirSync(path.dirname(file), { recursive: true })
	fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`)
}
const { setId, total, ruleLocales } = read(args.config)
assert(typeof setId === 'string' && /^[\w-]+$/u.test(setId) && Number.isSafeInteger(total) && total > 0 && Array.isArray(ruleLocales) && ruleLocales.length && new Set(ruleLocales).size === ruleLocales.length, 'Invalid set or rule locales')
const canonical = read(args.canonical)
const translations = read(args.localizations)
assert(canonical.setId === setId && translations.setId === setId && canonical.cards.length === total, 'Canonical or localization set mismatch')
const input = args['input-dir']
const manifest = read(path.join(input, 'input-manifest.json'))
const output = path.join(args.run, 'ocr-review')
const selected = args.cards ? new Set(args.cards.split(',')) : undefined
const normalize = text => String(text ?? '').normalize('NFC').replace(/\s+/gu, ' ').trim()

function fieldsOf(card, localized) {
	const fields = { name: localized?.name, illustrator: card.illustrator }
	for (const field of ['evolveFrom', 'description', 'effect']) if (card[field]) fields[field] = localized?.[field]
	if (card.hp != null) fields.hp = card.hp
	for (const key of ['attacks', 'abilities']) {
		for (const [index, item] of (card[key] ?? []).entries()) {
			const prefix = `${key}[${index}]`
			const value = localized?.[key]?.[index]
			fields[`${prefix}.name`] = value?.name
			if (item.effect) fields[`${prefix}.effect`] = value?.effect
			if (item.damage != null) fields[`${prefix}.damage`] = item.damage
		}
	}
	return fields
}

const comparisons = new Map()
for (const locale of ruleLocales) {
	assert(/^[a-z]{2}(?:-[a-z]{2})?$/u.test(locale), 'Invalid OCR locale')
	const originals = manifest.records.filter(record => record.locale === locale)
	const inputs = new Map(originals.map(row => [row.id, row.sourceSha256]))
	assert.equal(inputs.size, originals.length, 'Duplicate original image')
	const rows = manifest.prepareOnly ? originals : read(path.join(input, `apple-vision-${locale}.json`))
	const byId = new Map(rows.map(row => [row.id, row]))
	assert.equal(byId.size, rows.length, 'Duplicate full-image OCR result')
	for (const [index, card] of canonical.cards.entries()) {
		const number = String(index + 1).padStart(3, '0')
		const id = `${setId}-${number}`
		assert.equal(card.id, id, 'Non-contiguous canonical cards')
		if (selected && !selected.has(id)) continue
		const row = byId.get(id)
		const file = path.join(args['work-dir'], locale, `${id}.png`)
		const bytes = fs.readFileSync(file)
		assert(bytes.length && row?.locale === locale && hash(bytes) === row.sourceSha256 && inputs.get(id) === row.sourceSha256, `${id}/${locale}: missing or stale full-image OCR`)
		const lines = row.lines?.filter(line => typeof line?.text === 'string' && normalize(line.text)) ?? []
		const text = normalize(lines.map(line => line.text).join(' '))
		const fields = fieldsOf(card, translations.cards[id]?.locales?.[locale])
		const gaps = Object.keys(fields).filter(field => {
			const expected = normalize(fields[field])
			if (!expected || /TODO|\uFFFD/iu.test(expected)) return true
			if (field === 'hp' || field.endsWith('.damage')) return !lines.some(line => normalize(line.text) === expected)
			return !text.includes(expected)
		})
		const pages = lines.length ? [{ pass: 'native', model: 'apple-vision', lines }] : []
		comparisons.set(`${id}/${locale}`, { id, locale, number, file, sourceImageSha256: row.sourceSha256, sourceImageBytes: bytes.length, fields, gaps, pages })
	}
}
assert.equal(comparisons.size, (selected?.size ?? total) * ruleLocales.length, 'Unknown pilot cards')
const gaps = [...comparisons.values()].filter(row => row.gaps.length).map(({ id, locale, sourceImageSha256, gaps }) => ({ id, locale, sourceImageSha256, fields: gaps }))
const jobs = args.jobs ? read(args.jobs) : []
if (args.jobs) assert.notEqual(path.resolve(args.jobs), path.resolve(output, 'gaps.json'), 'Keep reviewed jobs separate from the generated gaps')
assert(Array.isArray(jobs) && (!args.execute || (args.budget && jobs.length)), '--execute requires explicit --jobs and --budget')

async function prepareImages() {
	const sharp = await loadSharp(fileURLToPath(new URL('../', import.meta.url)), fileURLToPath(new URL('../../tcgp/', import.meta.url)))
	const seen = new Set()
	for (const job of jobs) {
		const { id, locale, sourceImageSha256, fields, crop } = job
		const row = comparisons.get(`${id}/${locale}`)
		assert(row && row.id === id && row.locale === locale && row.sourceImageSha256 === sourceImageSha256 && fields?.length && Array.isArray(fields) && !Object.hasOwn(job, 'page'), 'Missing or stale review job')
		if (!row.pages.length && !crop) assert.equal(fields.length, row.gaps.length, 'Missing full-image OCR fields')
		for (const field of fields) {
			const key = `${id}/${locale}/${crop ? 'crop' : 'native'}/${field}`
			if (!row.gaps.includes(field) && Object.hasOwn(row.fields, field) && ['conflict', 'low-confidence'].includes(job.reason)) row.gaps.push(field)
			assert(row.gaps.includes(field) && !seen.has(key), `Unknown, matched or duplicate review field: ${key}`)
			seen.add(key)
		}
		fields.sort()
		const bytes = fs.readFileSync(row.file)
		assert.equal(hash(bytes), sourceImageSha256, 'OCR image changed before review')
		const image = sharp(bytes)
		if (crop) {
			const { left, top, width, height } = crop
			assert([left, top, width, height].every(Number.isSafeInteger) && left >= 0 && top >= 0 && width > 0 && height > 0, 'Invalid OCR crop')
			job.crop = { left, top, width, height }
			image.extract(job.crop).resize({ width: width * 3 })
		}
		const png = await image.png().toBuffer()
		job.imageSha256 = hash(png)
		job.imageFile = path.join(output, `${id}-${locale}-${job.imageSha256}.png`)
		fs.writeFileSync(job.imageFile, png)
	}
}

await withReviewLock(args.run, async runVisualReview => {
	write(path.join(output, 'gaps.json'), gaps)
	if (jobs.length) await prepareImages()
	const billing = args.budget ? await runVisualReview({ setId, jobs, budget: read(args.budget), execute: args.execute }) : undefined
	for (const job of jobs) {
		if (job.page) comparisons.get(`${job.id}/${job.locale}`).pages.push({
			...job.page, ...(['conflict', 'low-confidence'].includes(job.reason) ? { reason: job.reason } : {}),
		})
	}
	let missingFullImages = 0
	const review = []
	for (const { id, locale, number, sourceImageSha256, sourceImageBytes, pages, fields, gaps: pending } of comparisons.values()) {
		if (!hasFullImageText(pages)) missingFullImages++
		for (const field of pending) {
			const candidates = pages.filter(page => page.candidate && Object.hasOwn(page.candidate, field))
				.map(({ pass, model, candidate, reason }) => ({ pass, model, text: candidate[field], reason }))
			review.push({ id, locale, field, structured: fields[field] ?? null, candidates })
		}
		write(path.join(output, 'input', locale, `${number}.json`), { cardId: id, locale, sourceImageSha256, sourceImageBytes, pages })
	}
	write(path.join(output, 'review.json'), review)
	console.log(JSON.stringify({ compared: comparisons.size, missingFullImages, cardsWithGaps: gaps.length, reviewJobs: jobs.length, billing }, null, 2))
	if (missingFullImages) process.exitCode = 2
})
