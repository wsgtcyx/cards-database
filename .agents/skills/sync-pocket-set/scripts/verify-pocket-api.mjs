import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { isDeepStrictEqual, parseArgs } from 'node:util'
import { nonPackCardIds } from '../../../../scripts/utils/pocket-pack-membership.mjs'

const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
const stringHash = value => sha256(JSON.stringify(value))
const sortedIds = rows => rows.map(row => row.id).sort()
const boosterId = (set, slug) => `boo_${set}-${slug}`
const siteLocale = locale => ({ 'pt-br': 'pt', 'zh-tw': 'zh-TW' })[locale] ?? locale
const routeId = id => id.replace(/^A1-(?=\d{3}$)/, '')
const pageSize = 100

export function siteMembership(config, membership) {
	if (config.sitePromoSimulator === true) {
		assert(/^P-[A-Z]$/.test(config.setId) && config.slug, 'Only a Promo series may use a site simulator')
		return [config.slug]
	}
	if (config.boosters.length > 1) return membership.map(slug => boosterId(config.setId, slug))
	if (!config.nonPackIds?.length) return undefined
	assert(config.slug, 'Single booster with exclusions requires a site slug')
	return membership.length ? [config.slug] : []
}

export function releasePools(config, cards) {
	const { setId, total, officialCount, boosters, nameLocales, ruleLocales } = config
	assert.match(setId, /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/)
	assert(Number.isSafeInteger(total) && total > 0 && Object.keys(cards).length === total, 'Invalid card count')
	assert(Number.isSafeInteger(officialCount) && officialCount >= 0 && officialCount <= total, 'Invalid official count')
	assert(nameLocales.includes('en') && ruleLocales.includes('en') && ruleLocales.every(locale => nameLocales.includes(locale)), 'Invalid locales')
	const ids = Array.from({ length: total }, (_, index) => `${setId}-${String(index + 1).padStart(3, '0')}`)
	const excluded = nonPackCardIds(config.nonPackIds, new Set(ids))
	const pools = new Map(boosters.map(({ slug }) => [slug, []]))
	assert(pools.size && pools.size === boosters.length, 'Missing or duplicate booster')
	for (const slug of pools.keys()) assert.match(slug, /^[\w-]+$/)
	for (const id of ids) {
		const packs = cards[id]?.boosters
		assert(Array.isArray(packs) && new Set(packs).size === packs.length && packs.every(slug => pools.has(slug)), `${id} invalid boosters`)
		if (excluded) assert.equal(!packs.length, excluded.has(id), `${id} nonPackIds mismatch`)
		for (const slug of packs) pools.get(slug).push(id)
	}
	return { ids, pools }
}

export function filterDigest(rows) {
	const entries = rows.map(row => [row.id, {
		types: row.types.map(type => type.value),
		category: row.category.value,
		...(row.stage && { stage: row.stage.value }),
		...(row.trainerType && { trainerType: row.trainerType.value }),
		...(row.suffix && { suffix: row.suffix.value }),
	}]).sort(([left], [right]) => left.localeCompare(right))
	const cards = Object.fromEntries(entries)
	assert.equal(Object.keys(cards).length, rows.length, 'Duplicate catalog ID')
	return stringHash(cards)
}

export function checkFilterIndex(index, sourceHead, dataSha256) {
	assert.match(sourceHead, /^[a-f0-9]{40}$/)
	assert.equal(index.source.head, sourceHead, 'Wrong cards-database HEAD')
	assert.equal(index.source.repository, 'https://github.com/wsgtcyx/cards-database')
	assert.equal(index.source.endpoint, '/v2/en/cards/search')
	assert.equal(index.source.dataSha256, dataSha256, 'Wrong source digest')
	assert.equal(stringHash(index.cards), dataSha256, 'Stale filter index')
}

export function routeGaps(ids, english, localized) {
	return ids.filter(id => {
		const route = routeId(id)
		return english[route]?.id !== id || localized[route]?.id !== id || localized[route].localId !== route
	})
}

function siteTable(site, locale, head) {
	const file = `locales/card/${siteLocale(locale)}.json`
	return JSON.parse(head
		? execFileSync('git', ['-C', site, 'show', `${head}:${file}`], { maxBuffer: 16 * 1024 * 1024 })
		: readFileSync(path.join(site, file)))
}

function checkDetail(card, row, raw, packs, locale, translate) {
	const equal = (actual, expected, field) => assert.deepEqual(actual, expected, `${locale} ${card.id} ${field}`)
	const text = (value, field) => {
		if (value === undefined) return undefined
		assert(value?.[locale]?.trim(), `${locale} ${card.id} missing ${field}`)
		return value[locale]
	}
	equal(row.boosters, packs.map(({ id, name }) => ({ id, name })), 'search.boosters')
	for (const field of ['category', 'rarity', 'trainerType', 'stage', 'suffix']) {
		equal(row[field]?.value, raw[field], `search.${field}`)
		equal(card[field], translate(field, raw[field], locale), field)
	}
	for (const field of ['hp', 'retreat', 'illustrator']) {
		equal(card[field], raw[field], field)
		equal(row[field], raw[field], `search.${field}`)
	}
	for (const field of ['evolveFrom', 'description', 'effect']) equal(card[field], text(raw[field], field), field)
	if (raw.item || card.item) equal(card.item, { name: text(raw.item?.name, 'item.name'), effect: text(raw.item?.effect, 'item.effect') }, 'item')
	const typeLabel = type => translate('types', type, locale)
	equal(row.types.map(type => type.value), raw.types ?? [], 'search.types')
	equal(card.types, raw.types?.map(typeLabel), 'types')
	for (const field of ['weaknesses', 'resistances']) {
		equal(card[field], raw[field]?.map(({ type, value }) => ({ type: typeLabel(type), value })), field)
	}
	for (const field of ['attacks', 'abilities']) {
		equal(card[field]?.length, raw[field]?.length, field)
		for (const [index, action] of (raw[field] ?? []).entries()) {
			const actual = card[field][index]
			for (const key of ['name', 'effect']) equal(actual[key], text(action[key], `${field}.${key}`), `${field}.${key}`)
			equal(actual.cost, action.cost?.map(typeLabel), `${field}.cost`)
			equal(actual.damage, action.damage, `${field}.damage`)
			equal(actual.type, translate('abilityType', action.type, locale), `${field}.type`)
		}
	}
}

function checkRelations(relations, card, localized, canonical, normalize, nameCounts) {
	assert.equal(relations.cardId, card.id)
	const source = canonical.get(card.id)
	assert.equal(relations.sameName?.total ?? 0, nameCounts.get(normalize(source.name)) - 1, `${card.id} sameName total`)
	assert.equal(relations.evolvesFrom?.total ?? 0, nameCounts.get(normalize(source.evolveFrom)) ?? 0, `${card.id} evolvesFrom total`)
	for (const field of ['sameName', 'evolvesFrom', 'attacks', 'abilities']) {
		const actions = field === 'attacks' || field === 'abilities'
		const groups = actions ? relations[field] : [relations[field]].filter(Boolean)
		for (const group of groups) {
			const label = `${card.id} ${field} ${group.canonicalName}`
			const key = normalize(group.canonicalName)
			if (actions) assert(source[field]?.some((action, index) => action.name === group.canonicalName && card[field][index].name === group.name), label)
			else assert.equal(group.canonicalName, field === 'sameName' ? source.name : source.evolveFrom, label)
			assert(group.total > 0 && group.items.length === Math.min(group.total, 6), label)
			assert.equal(new Set(sortedIds(group.items)).size, group.items.length, label)
			for (const item of group.items) {
				const other = canonical.get(item.id)
				assert(other && item.id !== card.id, label)
				assert(actions ? other[field]?.some(action => normalize(action.name) === key) : normalize(other.name) === key, label)
				for (const property of ['name', 'image', 'localId', 'category']) assert.equal(item[property], localized.get(item.id)[property], label)
			}
		}
	}
}

export async function verifyPocketApi({ config, cards, api, origins = [], request = fetch, site, oldHead, sourceHead }) {
	const { ids, pools } = releasePools(config, cards)
	const { setId, nameLocales, ruleLocales, imagesPolicy, r2Origin, boosters } = config
	const imageLocales = imagesPolicy?.cardLocales ?? ruleLocales
	const boosterImageLocales = imagesPolicy?.boosterImageLocales ?? ['en', ...ruleLocales.filter(locale => ['ja', 'ko'].includes(locale))]
	for (const [field, locales] of Object.entries({ nameLocales, ruleLocales, imageLocales, boosterImageLocales })) {
		assert.deepEqual([...locales].sort(), [...api.languages].sort(), `${field} must cover all API languages`)
	}
	const canonical = new Map(api.getCompiledCards('en').map(card => [card.id, card]))
	const catalogIds = [...canonical.keys()].sort()
	const nameCounts = new Map()
	for (const card of canonical.values()) {
		const key = api.normalizeCanonicalName(card.name)
		nameCounts.set(key, (nameCounts.get(key) ?? 0) + 1)
	}
	const sets = api.getCompiledSets('en')
	const packIds = sortedIds(sets.flatMap(set => set.boosters ?? []))
	const nonPackIds = ids.filter(id => !cards[id].boosters.length)
	const report = { set: setId, sourceHead, nameLocales, ruleLocales, imageLocales, boosterImageLocales, nonPackIds, locales: {} }
	const english = site && siteTable(site, 'en', oldHead)
	if (oldHead) report.cutover = { oldHead, missingByLocale: {}, atRisk: false }
	for (const locale of nameLocales) {
		const compiled = api.getCompiledCards(locale)
		assert.deepEqual(sortedIds(compiled), catalogIds, `${locale} compiled catalog`)
		const localized = new Map(compiled.map(card => [card.id, card]))
		const responses = new Map()
		let updatedDifferences = 0
		async function compare(route, value, detail = false) {
			assert(value, `${locale} missing compiled ${route}`)
			const expected = JSON.parse(JSON.stringify(value))
			delete expected.thirdParty
			const updated = expected.updated
			if (detail) delete expected.updated
			const endpoint = `/v2/${locale}/${route}`
			let verified = expected
			for (const origin of origins) {
				const response = await request(origin + endpoint, { signal: AbortSignal.timeout(30000), redirect: 'manual' })
				const label = `${origin}${endpoint}`
				assert.equal(response.status, 200, `${label} HTTP ${response.status}`)
				const actual = await response.json()
				if (detail) {
					if (actual.updated !== updated) updatedDifferences++
					delete actual.updated
				}
				assert(isDeepStrictEqual(actual, expected), `${label} differs from local build`)
				verified = actual
			}
			responses.set(route, stringHash(expected))
			return verified
		}

		async function search(filter, expectedIds) {
			const rows = []
			const total = expectedIds.length
			const totalPages = Math.max(1, Math.ceil(total / pageSize))
			for (let page = 1; page <= totalPages; page++) {
				const query = { ...filter, page: String(page), pageSize: String(pageSize) }
				const route = `cards/search?${new URLSearchParams(query)}`
				const result = await compare(route, api.searchCatalogCards(locale, query))
				assert.deepEqual(result.pagination, { page, pageSize, total, totalPages }, route)
				assert.equal(result.items.length, Math.min(pageSize, total - rows.length), route)
				rows.push(...result.items)
			}
			assert.deepEqual(sortedIds(rows), [...expectedIds].sort(), `${locale} ${JSON.stringify(filter)} IDs`)
			return new Map(rows.map(row => [row.id, row]))
		}

		const options = await compare('cards/search/options', api.getCatalogSearchOptions(locale))
		assert.equal(options.total, catalogIds.length)
		assert.deepEqual(options.sets.map(row => row.value).sort(), sortedIds(sets))
		assert.deepEqual(options.boosters.map(row => row.value).sort(), packIds)
		const set = await compare(`sets/${setId}`, api.getCompiledSets(locale).find(entry => entry.id === setId))
		const name = config.setNames[locale]
		const base = `${r2Origin}/${locale}/tcgp/${setId}`
		assert(name?.trim() && set.name === name, `${locale} set name`)
		assert.equal(set.releaseDate, config.releaseDate)
		assert.deepEqual(set.cardCount, { official: config.officialCount, total: config.total })
		assert.deepEqual(sortedIds(set.cards), [...ids].sort())
		assert.deepEqual(options.sets.find(row => row.value === setId), { value: setId, count: ids.length, label: name, releaseDate: config.releaseDate })
		const expectedPacks = boosters.map(({ slug, names }) => {
			const overrides = config.imageEvidence?.boosters?.find(entry => entry.slug === slug)?.assetUrls
			const asset = key => overrides?.[key]?.[locale] ?? `${base}/boosters/${slug}/${key}.webp`
			assert(names[locale]?.trim(), `${locale} missing ${slug} name`)
			return { id: boosterId(setId, slug), name: names[locale], logo: asset('logo'), artwork_front: asset('artwork_front') }
		})
		assert.deepEqual(set.boosters, expectedPacks, `${locale} booster names and assets`)
		assert.equal(set.logo, expectedPacks[0].logo.replace(/\.webp$/, ''), `${locale} set logo`)
		const rows = await search({ set: setId }, ids)
		const query = { set: setId, q: cards[ids[0]].name[locale], page: '1', pageSize: String(pageSize) }
		const named = await compare(`cards/search?${new URLSearchParams(query)}`, api.searchCatalogCards(locale, query))
		assert.deepEqual(named.items.find(row => row.id === ids[0]), rows.get(ids[0]), `${locale} localized name search`)
		if (locale === 'en') {
			const catalog = await search({}, catalogIds)
			for (const [id, row] of rows) assert.deepEqual(row, catalog.get(id), `${id} global search`)
			report.dataSha256 = filterDigest([...catalog.values()])
			if (oldHead) {
				const missing = new Set(routeGaps([...catalog.keys()], english, english))
				report.cutover.firstMissingInCatalog = [...missing][0]
				const names = new Set([...missing].map(id => api.normalizeCanonicalName(canonical.get(id).name)))
				const oldCard = [...canonical.values()].find(card => !missing.has(card.id) && names.has(api.normalizeCanonicalName(card.name)))
				if (oldCard) {
					const related = await compare(`cards/${oldCard.id}/relations`, api.getCardRelations(locale, oldCard.id))
					const target = related.sameName?.items.find(card => missing.has(card.id))
					if (target) report.cutover.relationExample = { from: oldCard.id, to: target.id }
				}
			}
		}
		const packs = {}
		for (const [slug, members] of pools) {
			const booster = boosterId(setId, slug)
			const option = options.boosters.find(row => row.value === booster)
			assert.deepEqual(option, { value: booster, label: boosters.find(pack => pack.slug === slug).names[locale], count: members.length, set: { id: setId, name } })
			const hits = await search({ booster }, members)
			for (const [id, row] of hits) assert.deepEqual(row, rows.get(id), `${locale} ${id} ${slug} search`)
			packs[slug] = hits.size
		}
		const table = site && siteTable(site, locale, oldHead)
		if (table) {
			const gaps = routeGaps(catalogIds, english, table)
			if (oldHead) {
				report.cutover.missingByLocale[locale] = gaps
				report.cutover.atRisk ||= gaps.length > 0
			} else {
				assert.deepEqual(gaps, [], `${locale} missing site routes`)
				assert.deepEqual(sortedIds(Object.values(table)), catalogIds, `${locale} site catalog`)
			}
		}
		const briefs = new Map(set.cards.map(card => [card.id, card]))
		for (let start = 0; start < ids.length; start += 6) {
			await Promise.all(ids.slice(start, start + 6).map(async id => {
				const raw = cards[id]
				const localId = id.slice(setId.length + 1)
				const image = config.imageBaseOverrides?.[id]?.[locale] ?? `${base}/${localId}`
				const card = await compare(`cards/${id}`, localized.get(id), true)
				const row = rows.get(id)
				for (const entry of [card, row, briefs.get(id)]) {
					assert.equal(entry.localId, localId, id)
					assert.equal(entry.image, image, `${locale} ${id} image`)
					assert(raw.name[locale]?.trim() && entry.name === raw.name[locale], `${locale} ${id} name`)
				}
				assert.deepEqual(row.set, { id: setId, name }, id)
				assert.deepEqual(card.set, { ...row.set, logo: set.logo, cardCount: set.cardCount, ...(set.symbol && { symbol: set.symbol }) }, id)
				const membership = raw.boosters.map(slug => expectedPacks.find(pack => pack.id === boosterId(setId, slug)))
				assert.deepEqual(card.boosters, boosters.length === 1 && membership.length ? undefined : membership, `${id} detail.boosters`)
				checkDetail(card, row, raw, membership, locale, api.translate)
				const relations = await compare(`cards/${id}/relations`, api.getCardRelations(locale, id))
				checkRelations(relations, card, localized, canonical, api.normalizeCanonicalName, nameCounts)
				if (table && !oldHead) {
					const entry = table[routeId(id)]
					assert.equal(entry.name, card.name, `${locale} ${id} site name`)
					assert.equal(entry.image, image, `${locale} ${id} site image`)
					assert.deepEqual(entry.pack, siteMembership(config, raw.boosters), `${locale} ${id} site membership`)
				}
			}))
		}
		report.locales[locale] = {
			total: options.total, sets: sets.length, boosters: packIds.length, set: rows.size, packs,
			details: ids.length, relations: ids.length, endpoints: responses.size, updatedDifferences,
			responsesSha256: stringHash([...responses].sort(([left], [right]) => left.localeCompare(right))),
		}
	}
	if (site && !oldHead) {
		checkFilterIndex(JSON.parse(readFileSync(path.join(site, 'data/decks/card-filter-index.json'))), sourceHead, report.dataSha256)
		report.siteBindingVerified = true
	}
	return report
}

function apiOrigin(value, production) {
	const url = URL.parse(value)
	assert(url && !url.username && !url.password && url.href === `${url.origin}/`, 'Expected API origin without path, credentials or query')
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
	assert(production ? !loopback && url.protocol === 'https:' : loopback && ['http:', 'https:'].includes(url.protocol), 'Expected loopback local API or HTTPS production API')
	return url.origin
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
	const { values } = parseArgs({ options: {
		'set-id': { type: 'string' }, 'set-config': { type: 'string' }, 'reviewed-cards': { type: 'string' },
		offline: { type: 'boolean' }, 'local-api': { type: 'string' }, 'production-api': { type: 'string' },
		site: { type: 'string' }, 'old-site-head': { type: 'string' }, 'source-head': { type: 'string' }, output: { type: 'string' },
	} })
	const { 'set-id': id, 'local-api': local, 'production-api': production, 'source-head': sourceHead, 'old-site-head': oldHead, site, offline } = values
	assert.match(id, /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/)
	assert(offline ? !local && !production : local, 'Choose --offline or --local-api [--production-api]')
	if (oldHead) assert(site && /^[a-f0-9]{40}$/.test(oldHead), 'Expected --site and full --old-site-head')
	if (production || sourceHead || (site && !oldHead)) assert.match(sourceHead, /^[a-f0-9]{40}$/, 'Expected full --source-head')
	const origins = offline ? [] : [apiOrigin(local, false)]
	if (production) origins.push(apiOrigin(production, true))
	const prefix = `meta/pocket-source-reviews/${id}/${id}`
	const configBytes = readFileSync(values['set-config'] ?? `${prefix}.source-config.json`)
	const cardBytes = readFileSync(values['reviewed-cards'] ?? `${prefix}.reviewed-raw.json`)
	const config = JSON.parse(configBytes)
	assert.equal(config.setId, id)
	const { languages } = await import('../../../../server/src/util.ts')
	const { getCompiledCards } = await import('../../../../server/src/V2/Components/Card.ts')
	const { getCompiledSets } = await import('../../../../server/src/V2/Components/Set.ts')
	const search = await import('../../../../server/src/V2/Components/CardSearch.ts')
	const { default: translate } = await import('../../../../server/compiler/utils/translationUtil.ts')
	const result = await verifyPocketApi({
		config, cards: JSON.parse(cardBytes), site, oldHead, sourceHead, origins,
		api: { languages, getCompiledCards, getCompiledSets, translate, ...search },
	})
	const report = {
		...result, checkedAt: new Date().toISOString(), configSha256: sha256(configBytes), reviewedCardsSha256: sha256(cardBytes),
		mode: offline ? 'offline' : production ? 'production' : 'local', localHttpVerified: !!local,
		productionHttpVerified: !!production, productionOrigin: origins[1], passed: !result.cutover?.atRisk,
	}
	if (report.cutover?.atRisk) {
		console.error('Old site lacks card routes. Verify compatibility before switching the API.')
		process.exitCode = 2
	}
	const output = JSON.stringify(report, null, 2)
	if (values.output) writeFileSync(values.output, `${output}\n`, { flag: 'wx' })
	console.log(output)
}
