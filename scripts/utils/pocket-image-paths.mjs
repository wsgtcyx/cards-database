import assert from 'node:assert/strict'

const origin = 'https://game.pokemontcgpocket.app'
const locales = new Set(['en', 'fr', 'es', 'it', 'de', 'pt-br', 'zh-tw', 'ja', 'ko'])
const slugPattern = /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/

function versionedKey(manifest, url, prefix, suffix) {
	const start = `${origin}/${prefix}`
	assert(manifest.r2.origin === origin && typeof url === 'string' && url.startsWith(start)
		&& suffix.test(url.slice(start.length)), `Invalid image override for ${prefix}`)
	return url.slice(origin.length + 1)
}

export function cardImageBase(manifest, cardId, locale) {
	const { id, total } = manifest.set
	const number = cardId.slice(id.length + 1)
	assert(cardId.startsWith(`${id}-`) && /^\d{3}$/.test(number) && Number(number) > 0 && Number(number) <= total,
		`Invalid image card ID: ${cardId}`)
	assert(locales.has(locale) && Object.values(manifest.images.cardLanguages).includes(locale), `Invalid card image locale: ${locale}`)
	const base = `${locale}/tcgp/${id}/${number}`
	const url = manifest.imageBaseOverrides?.[cardId]?.[locale]
	return url === undefined ? base : versionedKey(manifest, url, `${base}/`, /^[a-f0-9]{16}$/)
}

export function boosterImageKey(manifest, slug, kind, locale) {
	assert(manifest.set.boosters.some(booster => booster.id === slug), `Invalid image booster: ${slug}`)
	assert(kind === 'logo' || kind === 'artwork_front', `Invalid booster image kind: ${kind}`)
	assert(locales.has(locale) && Object.values(manifest.images.packLanguages).includes(locale), `Invalid booster image locale: ${locale}`)
	const base = `${locale}/tcgp/${manifest.set.id}/boosters/${slug}/${kind}`
	const url = manifest.imageEvidence?.boosters?.find(booster => booster.slug === slug)?.assetUrls?.[kind]?.[locale]
	return url === undefined ? `${base}.webp` : versionedKey(manifest, url, `${base}-`, /^[a-f0-9]{16}\.webp$/)
}

function fields(value, label) {
	assert(value && typeof value === 'object' && !Array.isArray(value), `Invalid ${label}`)
	return Object.keys(value)
}

export function validateImageOverrides(manifest) {
	const { set, imageBaseOverrides = {}, imageEvidence = {} } = manifest
	assert(typeof set.id === 'string' && slugPattern.test(set.id), 'Invalid image set ID')
	fields(imageEvidence, 'imageEvidence')
	for (const cardId of fields(imageBaseOverrides, 'imageBaseOverrides')) {
		const languages = fields(imageBaseOverrides[cardId], `imageBaseOverrides.${cardId}`)
		assert(languages.length, `Empty imageBaseOverrides.${cardId}`)
		for (const locale of languages) cardImageBase(manifest, cardId, locale)
	}
	const { boosters = [] } = imageEvidence
	assert(Array.isArray(boosters), 'Invalid imageEvidence.boosters')
	const remaining = new Set(set.boosters.map(booster => booster.id))
	assert(remaining.size === set.boosters.length && [...remaining].every(slug => typeof slug === 'string' && slugPattern.test(slug)),
		'Invalid or duplicate image booster ID')
	for (const booster of boosters) {
		assert(remaining.delete(booster?.slug), `Invalid or duplicate image booster: ${booster?.slug}`)
		const { slug, assetUrls = {} } = booster
		for (const kind of fields(assetUrls, 'assetUrls')) {
			const languages = fields(assetUrls[kind], `assetUrls.${kind}`)
			assert(languages.length, `Empty assetUrls.${kind}`)
			for (const locale of languages) boosterImageKey(manifest, slug, kind, locale)
		}
	}
}

export function assertImageKeyHash(key, sha256) {
	const version = key.match(/\/([a-f0-9]{16})\/high\.webp$/) ?? key.match(/\/(?:logo|artwork_front)-([a-f0-9]{16})\.webp$/)
	if (version) assert.equal(sha256.slice(0, 16), version[1], `${key}: image version does not match SHA-256`)
}
