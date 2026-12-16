import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { hasFullImageText } from '../../../../scripts/ocr-localized-card-images-evidence.mjs'
import { boosterImageKey, cardImageBase } from '../../../../scripts/utils/pocket-image-paths.mjs'
import { nonPackCardIds } from '../../../../scripts/utils/pocket-pack-membership.mjs'
import { sha256 } from './r2-curl.mjs'

export const reviewFields = ['auditHash', 'reviewedCardsHash', 'imageEvidenceHash']

function checkSource(source, url, label, locale) {
	assert(typeof url === 'string' && URL.canParse(url) && new URL(url).protocol === 'https:'
		&& !source.languageFallback && (source.sourceLocale === undefined || source.sourceLocale === locale)
		&& Number.isSafeInteger(source.bytes) && source.bytes > 0 && typeof source.sha256 === 'string'
		&& /^[a-f0-9]{64}$/.test(source.sha256), `${label}: invalid source evidence`)
}

function localized(card, locale) {
	const fields = {}
	for (const field of ['name', 'description', 'effect', 'evolveFrom']) if (card[field]) fields[field] = card[field][locale]
	for (const group of ['attacks', 'abilities']) {
		if (card[group]) fields[group] = card[group].map(item => Object.fromEntries(
			['name', 'effect'].filter(field => item[field]).map(field => [field, item[field][locale]])))
	}
	return fields
}

function checkOcr(root, { cardId, locale, source, ocr }, number, card, high) {
	const label = `${cardId}/${locale}: OCR`
	const artifact = `ocr/${locale}/${number}.json`
	assert(ocr?.artifact === artifact, `${label} artifact mismatch`)
	const bytes = fs.readFileSync(path.join(root, artifact))
	assert(ocr.bytes === bytes.length && ocr.sha256 === sha256(bytes), `${label} digest mismatch`)
	const input = ocr.source ?? source
	if (ocr.source !== undefined || ocr.highSha256 !== undefined) {
		checkSource(ocr.source, ocr.source?.url, label, locale)
		assert(typeof input.gameId === 'string' && /^[\w-]+$/.test(input.gameId) && ocr.highSha256 === high.sha256,
			`${label} delivery mismatch`)
	}
	const data = JSON.parse(bytes)
	assert(data.cardId === cardId && data.locale === locale && data.sourceImageSha256 === input.sha256
		&& data.sourceImageBytes === input.bytes && (data.gameId === undefined || !ocr.source || data.gameId === input.gameId)
		&& hasFullImageText(data.pages), `${label} input mismatch`)
	assert.deepEqual(data.chosen, localized(card, locale), `${label} differs from reviewed cards`)
}

export function reviewBinding(options, manifest, objects) {
	const { set, metadata, images } = manifest
	for (const name of ['audit', 'reviewed-cards', 'image-evidence']) assert(options[name], `Expected --${name}`)
	const auditBytes = fs.readFileSync(options.audit)
	const cardBytes = fs.readFileSync(options['reviewed-cards'])
	const imageBytes = fs.readFileSync(options['image-evidence'])
	const audit = JSON.parse(auditBytes)
	const cards = JSON.parse(cardBytes)
	const evidence = JSON.parse(imageBytes)
	const { id, total } = set
	const rules = new Set(metadata.ruleLocales)
	const locales = new Set(Object.values(images.cardLanguages))
	assert(Array.isArray(metadata.ruleLocales) && rules.size && rules.size === metadata.ruleLocales.length
		&& metadata.ruleLocales.every(locale => locales.has(locale)), 'Invalid rule locales for image evidence')
	assert(audit.schemaVersion === 1 && audit.passed === true && audit.setId === id && audit.counts.cards === total
		&& audit.counts.locales === rules.size && audit.counts.findings === 0 && Array.isArray(audit.findings)
		&& !audit.findings.length && audit.tokenChecks.unresolved === 0, 'Invalid localization audit')
	assert(audit.reviewedCardsSha256 === sha256(JSON.stringify(cards)), 'Localization audit reviewedCardsSha256 mismatch')
	assert(Object.keys(cards).length === total, 'Wrong reviewed card count')
	const packs = new Set(set.boosters.map(pack => pack.id))
	const nonPack = nonPackCardIds(set.nonPackIds, new Set(Object.keys(cards)))
	for (let number = 1; number <= total; number++) {
		const cardId = `${id}-${String(number).padStart(3, '0')}`
		const card = cards[cardId]
		assert(card && metadata.ruleLocales.every(locale => typeof card.name?.[locale] === 'string' && card.name[locale].trim())
			&& Array.isArray(card.boosters) && card.boosters.every(pack => packs.has(pack))
			&& (!nonPack || nonPack.has(cardId) === !card.boosters.length), `${cardId}: invalid reviewed card`)
	}
	const { counts } = evidence
	assert(evidence.schemaVersion === 2 && evidence.setId === id && evidence.sources && typeof evidence.sources === 'object'
		&& !Array.isArray(evidence.sources) && Array.isArray(evidence.cards) && Array.isArray(evidence.boosters)
		&& counts.sourceCardImages === total * locales.size && evidence.cards.length === counts.sourceCardImages
		&& counts.mappedCardObjects === images.expectedObjects.cards && counts.boosterObjects === images.expectedObjects.boosters
		&& evidence.boosters.length === counts.boosterObjects, 'Invalid image evidence scope or counts')
	const pending = new Map(objects.map(item => [item.key, item]))
	function consume(key, output) {
		const item = pending.get(key)
		assert(item && output?.key === key && output.bytes === item.bytes && output.sha256 === item.sha256,
			`${key}: missing, duplicate or mismatched image evidence`)
		pending.delete(key)
	}
	const gameIds = new Map()
	let ocrArtifacts = 0
	for (const row of evidence.cards) {
		const { cardId, locale, source, outputs } = row
		assert(typeof cardId === 'string' && Object.hasOwn(cards, cardId) && locales.has(locale)
			&& Array.isArray(outputs) && outputs.length === 2, 'Invalid card image evidence')
		checkSource(source, source?.url, cardId, locale)
		const number = cardId.slice(id.length + 1)
		const base = cardImageBase(manifest, cardId, locale)
		const high = outputs.find(output => output.key === `${base}/high.webp`)
		consume(`${base}/high.webp`, high)
		consume(`${base}/low.webp`, outputs.find(output => output.key === `${base}/low.webp`))
		if (rules.has(locale) || row.ocr !== undefined) {
			checkOcr(path.dirname(options['image-evidence']), row, number, cards[cardId], high)
			if (row.ocr.source) {
				const { gameId } = row.ocr.source
				assert(!gameIds.has(cardId) || gameIds.get(cardId) === gameId, `${cardId}: inconsistent OCR game ID`)
				gameIds.set(cardId, gameId)
			}
			ocrArtifacts++
		}
	}
	assert(ocrArtifacts === counts.ocrArtifacts, 'Invalid OCR evidence count')
	for (const { locale, slug, kind, source, output } of evidence.boosters) {
		assert(Object.values(images.packLanguages).includes(locale) && packs.has(slug)
			&& ['logo', 'artwork_front'].includes(kind), 'Invalid booster image evidence')
		checkSource(source, source?.evidenceUrl, slug, locale)
		consume(boosterImageKey(manifest, slug, kind, locale), output)
	}
	assert(!pending.size, 'Incomplete image evidence')
	return { auditHash: sha256(auditBytes), reviewedCardsHash: sha256(cardBytes), imageEvidenceHash: sha256(imageBytes) }
}
