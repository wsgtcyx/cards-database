#!/usr/bin/env node

import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { hasFullImageText } from '../../../../scripts/ocr-localized-card-images-evidence.mjs'

function arg(name) {
	const index = process.argv.indexOf(`--${name}`)
	const value = index >= 0 ? process.argv[index + 1] : undefined
	if (!value) throw new Error(`--${name} is required`)
	return value
}

function requireObject(value, label) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`${label} must be an object`)
	return value
}

function render(template, values) {
	return template.replace(/\{([^}]+)\}/gu, (_, key) => {
		if (values[key] === undefined) throw new Error(`Unknown template token: ${key}`)
		return String(values[key])
	})
}

const setId = arg('set-id')
const total = Number(arg('total'))
if (!Number.isInteger(total) || total < 1) throw new Error('--total must be a positive integer')
const sourceRoot = path.resolve(arg('source-root'))
const ocrRoot = path.resolve(arg('ocr-root'))
const manifest = JSON.parse(fs.readFileSync(path.resolve(arg('r2-manifest')), 'utf8'))
const output = path.resolve(arg('output'))
const configFile = path.resolve(arg('config'))
const configRoot = path.dirname(configFile)
const config = JSON.parse(fs.readFileSync(configFile, 'utf8'))
if (config.setId !== setId || config.total !== total) throw new Error('Config setId/total do not match CLI arguments')
const evidenceConfig = requireObject(config.imageEvidence, 'config.imageEvidence')
const localeConfig = requireObject(evidenceConfig.locales, 'config.imageEvidence.locales')
const localeEntries = Object.entries(localeConfig)
if (!localeEntries.length) throw new Error('config.imageEvidence.locales cannot be empty')
const ocrLocales = new Set(evidenceConfig.ocrLocales ?? [])
for (const locale of ocrLocales) if (!localeConfig[locale]) throw new Error(`OCR locale ${locale} is not an image locale`)
const bindings = new Map()
if (evidenceConfig.ocrBindings !== undefined) {
	const rows = JSON.parse(fs.readFileSync(fromConfigPath(evidenceConfig.ocrBindings, 'ocrBindings'), 'utf8'))
	if (!Array.isArray(rows) || rows.length !== total * ocrLocales.size) throw new Error('Expected one OCR binding per card and OCR locale')
	for (const row of rows) {
		const identity = `${row.id}/${row.locale}`
		if (bindings.has(identity)) throw new Error(`Duplicate OCR binding: ${identity}`)
		bindings.set(identity, row)
	}
}
for (const [locale, data] of localeEntries) {
	if (data.ocrDir !== undefined && (!ocrLocales.has(locale) || !bindings.size || !data.ocrDir)) {
		throw new Error(`${locale}: ocrDir requires ocrLocales and explicit ocrBindings`)
	}
}
const sourceUrlTemplate = evidenceConfig.sourceCardUrlTemplate
if (typeof sourceUrlTemplate !== 'string' || !sourceUrlTemplate) throw new Error('config.imageEvidence.sourceCardUrlTemplate is required')
const sourceSetId = evidenceConfig.sourceSetId
const boosterConfigs = evidenceConfig.boosters
if (!Array.isArray(boosterConfigs)) throw new Error('config.imageEvidence.boosters must be an array')
if (!boosterConfigs.length && (!/^P-[A-Z0-9]+$/u.test(setId) || config.boosterId ||
	(config.boosters !== undefined && (!Array.isArray(config.boosters) || config.boosters.length)))) {
	throw new Error('Only non-pack Promo sets can have empty imageEvidence.boosters')
}
const objects = new Map(manifest.objects.map(object => [object.key, object]))
if (objects.size !== manifest.objects.length) throw new Error('Duplicate R2 manifest key')
const hdManifest = evidenceConfig.hdManifest
	? JSON.parse(fs.readFileSync(fromConfigPath(evidenceConfig.hdManifest, 'hdManifest'), 'utf8'))
	: undefined
if (hdManifest && hdManifest.setId !== setId) throw new Error('HD manifest set mismatch')
const hdObjects = new Map((hdManifest?.objects ?? []).map(object => [object.key, object]))

function hdSource(key) {
	const selected = hdObjects.get(key)
	if (!selected) return undefined
	if (path.basename(selected.source.file) !== selected.source.file) throw new Error(`${key}: invalid HD source filename`)
	const file = path.join(path.resolve(arg('hd-source-root')), selected.source.file)
	const source = digest(file)
	if (source.sha256 !== selected.source.sha256 || source.bytes !== selected.source.bytes) throw new Error(`${key}: HD source changed`)
	return { url: selected.source.sourcePage, ...source, width: selected.source.width, height: selected.source.height, sourceLocale: selected.sourceLocale }
}

function fromConfigPath(value, label) {
	if (typeof value !== 'string' || !value) throw new Error(`${label} is required`)
	return path.resolve(configRoot, value)
}

function digest(file) {
	const bytes = fs.readFileSync(file)
	return { bytes: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') }
}

function numberedFile(directory, number) {
	const padded = String(number).padStart(3, '0')
	const candidates = [padded, String(number)].flatMap(stem => ['png', 'jpg', 'jpeg', 'webp'].map(extension => path.join(directory, `${stem}.${extension}`)))
	const file = candidates.find(candidate => fs.existsSync(candidate))
	if (!file) throw new Error(`${directory}: source image ${padded} not found`)
	return file
}

function cardLocation(cardId, locale, localId) {
	const prefix = `${locale}/tcgp/${setId}/${localId}`
	const override = config.imageBaseOverrides?.[cardId]?.[locale]
	if (override === undefined) return { prefix, hd: hdSource(`${prefix}/high.webp`) }
	const origin = URL.canParse(config.r2Origin) ? new URL(config.r2Origin) : undefined
	const version = typeof override === 'string' ? override.split('/').at(-1) : ''
	const selected = `${prefix}/${version}`
	if (origin?.protocol !== 'https:' || origin.origin !== config.r2Origin || override !== `${origin.origin}/${selected}`) {
		throw new Error(`${cardId}/${locale}: invalid image override origin or card path`)
	}
	const highKey = `${selected}/high.webp`
	if (/^hd-[a-f0-9]{12}$/u.test(version)) {
		const hd = hdSource(highKey)
		if (!hd) throw new Error(`${highKey}: selected HD source evidence missing`)
		return { prefix: selected, hd }
	}
	const high = objects.get(highKey)
	if (!/^[a-f0-9]{64}$/u.test(high?.sha256) || version !== high.sha256.slice(0, 16)) {
		throw new Error(`${cardId}/${locale}: image override version must match high.webp SHA-256`)
	}
	return { prefix: selected }
}

const cards = []
let mappedOutputs = 0
let ocrArtifacts = 0
for (let number = 1; number <= total; number++) {
	const localId = String(number).padStart(3, '0')
	let gameId
	for (const [locale, localeData] of localeEntries) {
		const cardId = `${setId}-${localId}`
		if (typeof localeData.dir !== 'string' || typeof localeData.sourceLocale !== 'string') throw new Error(`${locale}: dir and sourceLocale are required`)
		const sourceFile = numberedFile(path.join(sourceRoot, localeData.dir), number)
		const { prefix, hd } = cardLocation(cardId, locale, localId)
		const source = hd ?? digest(sourceFile)
		const outputs = ['high', 'low'].map(variant => {
			const key = `${prefix}/${variant}.webp`
			const object = objects.get(key)
			if (!object) throw new Error(`${key}: R2 manifest object missing`)
			mappedOutputs++
			return { key, bytes: object.bytes, sha256: object.sha256 }
		})
		let ocr
		if (ocrLocales.has(locale)) {
			const ocrFile = path.join(ocrRoot, locale, `${localId}.json`)
			const artifact = JSON.parse(fs.readFileSync(ocrFile, 'utf8'))
			const input = localeData.ocrDir ? digest(numberedFile(path.join(sourceRoot, localeData.ocrDir), number)) : source
			if (artifact.sourceImageSha256 !== input.sha256 || artifact.cardId !== cardId || artifact.locale !== locale ||
				((bindings.size || artifact.sourceImageBytes !== undefined) && artifact.sourceImageBytes !== input.bytes)) {
				throw new Error(`${ocrFile}: OCR evidence is not bound to its source image/card/locale`)
			}
			if (!input.bytes || !hasFullImageText(artifact.pages)) throw new Error(`${ocrFile}: missing full-image OCR text`)
			ocr = { artifact: `ocr/${locale}/${localId}.json`, ...digest(ocrFile) }
			if (bindings.size) {
				const row = bindings.get(`${cardId}/${locale}`)
				if (!artifact.chosen || !Object.keys(artifact.chosen).length) throw new Error(`${ocrFile}: missing chosen values`)
				if (!row || row.id !== cardId || row.locale !== locale || row.ocr !== ocr.artifact ||
					row.ocrSha256 !== input.sha256 || (row.sourceSha256 ?? row.highSha256) !== source.sha256 ||
					!/^[a-f0-9]{64}$/u.test(row.highSha256) || row.highSha256 !== outputs[0].sha256 ||
					typeof row.gameId !== 'string' || !/^[\w-]+$/u.test(row.gameId) ||
					(gameId !== undefined && gameId !== row.gameId) || (artifact.gameId !== undefined && row.gameId !== artifact.gameId) ||
					(hd && hd.sourceLocale !== locale)) throw new Error(`${cardId}/${locale}: OCR binding mismatch`)
				gameId = row.gameId
				const url = URL.canParse(row.ocrSource) ? new URL(row.ocrSource) : undefined
				if (url?.protocol !== 'https:' || url.username || url.password || url.search || url.hash) throw new Error(`${cardId}/${locale}: invalid OCR source URL`)
				ocr.source = { url: url.href, gameId: row.gameId, bytes: input.bytes, sha256: input.sha256 }
				ocr.highSha256 = row.highSha256
			}
			ocrArtifacts++
		}
		cards.push({
			cardId,
			locale,
			source: {
				url: render(sourceUrlTemplate, { sourceSetId, number, localId, locale, sourceLocale: localeData.sourceLocale, gameId: ocr?.source?.gameId, sha256Prefix: source.sha256.slice(0, 16) }),
				...source,
			},
			outputs,
			...(ocr ? { ocr } : {}),
		})
	}
}

function boosterSource(booster, kind, locale, sourceLocale) {
	const label = `${booster.slug}/${locale}/${kind}`
	if (kind === 'logo') {
		const root = fromConfigPath(booster.logoRoot, `${label}.logoRoot`)
		const file = path.join(root, render(booster.logoFilePattern ?? '{sourceLocale}.webp', { locale, sourceLocale }))
		const evidenceUrl = typeof booster.logoEvidenceUrl === 'string' ? booster.logoEvidenceUrl : booster.logoEvidenceUrl?.[locale]
		if (!fs.existsSync(file)) throw new Error(`${label}: localized logo missing`)
		return { evidenceUrl, ...digest(file) }
	}
	const neutral = typeof booster.artworkFile === 'string'
	if (neutral !== (booster.artworkLanguageNeutral === true) || neutral !== (typeof booster.artworkEvidenceUrl === 'string')) {
		throw new Error(`${label}: use localized artworkFile and artworkEvidenceUrl maps or set artworkLanguageNeutral=true for shared artwork`)
	}
	const file = neutral ? booster.artworkFile : booster.artworkFile?.[locale]
	const evidenceUrl = neutral ? booster.artworkEvidenceUrl : booster.artworkEvidenceUrl?.[locale]
	return { evidenceUrl, languageNeutral: neutral, ...digest(fromConfigPath(file, `${label}.artworkFile`)) }
}

const boosters = []
for (const booster of boosterConfigs) {
	if (typeof booster.slug !== 'string' || !booster.slug) throw new Error('Every imageEvidence booster requires a slug')
	for (const [locale, localeData] of localeEntries) {
		for (const kind of ['logo', 'artwork_front']) {
			const chosenUrl = booster.assetUrls?.[kind]?.[locale]
			const key = chosenUrl ? new URL(chosenUrl).pathname.slice(1) : `${locale}/tcgp/${setId}/boosters/${booster.slug}/${kind}.webp`
			const object = objects.get(key)
			if (!object) throw new Error(`${key}: booster R2 manifest object missing`)
			const hd = hdSource(key)
			const source = hd ? { evidenceUrl: hd.url, ...hd, languageNeutral: false, languageFallback: hd.sourceLocale !== locale }
				: boosterSource(booster, kind, locale, localeData.sourceLocale)
			if (typeof source.evidenceUrl !== 'string' || !source.evidenceUrl.trim()) throw new Error(`${booster.slug}/${locale}/${kind}: evidence URL is required`)
			boosters.push({ locale, slug: booster.slug, kind, source, output: { key, bytes: object.bytes, sha256: object.sha256 } })
		}
	}
}

const expected = {
	sourceCardImages: total * localeEntries.length,
	mappedCardObjects: total * localeEntries.length * 2,
	ocrArtifacts: total * ocrLocales.size,
	boosterObjects: boosterConfigs.length * localeEntries.length * 2,
}
if (cards.length !== expected.sourceCardImages || mappedOutputs !== expected.mappedCardObjects || ocrArtifacts !== expected.ocrArtifacts || boosters.length !== expected.boosterObjects) throw new Error('Evidence count contract failed')
const evidence = {
	schemaVersion: 2,
	setId,
	sources: requireObject(evidenceConfig.sources, 'config.imageEvidence.sources'),
	counts: expected,
	cards,
	boosters,
}
fs.mkdirSync(path.dirname(output), { recursive: true })
fs.writeFileSync(output, `${JSON.stringify(evidence, null, 2)}\n`)
console.log(JSON.stringify({ output, ...evidence.counts }, null, 2))
