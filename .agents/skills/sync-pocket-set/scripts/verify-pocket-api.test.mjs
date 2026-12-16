import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { checkFilterIndex, filterDigest, releasePools, routeGaps, siteMembership, verifyPocketApi } from './verify-pocket-api.mjs'

const digest = bytes => createHash('sha256').update(bytes).digest('hex')

test('site membership uses shared, explicit single-pack and multi-pack route keys', () => {
	const config = { setId: 'T1', slug: 'set-slug', boosters: [{ slug: 'first' }] }
	assert.equal(siteMembership(config, ['first']), undefined)
	config.nonPackIds = ['T1-002']
	assert.deepEqual(siteMembership(config, ['first']), ['set-slug'])
	assert.deepEqual(siteMembership(config, []), [])
	config.boosters.push({ slug: 'second' })
	assert.deepEqual(siteMembership(config, ['first', 'second']), ['boo_T1-first', 'boo_T1-second'])
	assert.deepEqual(siteMembership(config, []), [])
	config.sitePromoSimulator = true
	assert.throws(() => siteMembership(config, []), /Only a Promo/)
	const promo = { ...config, setId: 'P-Z', slug: 'promos-z' }
	assert.deepEqual(siteMembership(promo, []), ['promos-z'])
	assert.deepEqual(siteMembership(promo, ['first', 'second']), ['promos-z'])
})

test('C2 archived review and API counts include both non-pack printings', () => {
	const read = suffix => readFileSync(new URL(`../../../../meta/pocket-source-reviews/C2/C2.${suffix}.json`, import.meta.url))
	const config = JSON.parse(read('source-config'))
	const raw = read('reviewed-raw')
	const audit = JSON.parse(read('api-audit'))
	const { ids, pools } = releasePools(config, JSON.parse(raw))
	assert.equal(digest(raw), audit.reviewedCardsSha256)
	assert.deepEqual(ids.filter(id => !pools.get(config.slug).includes(id)), ['C2-099', 'C2-116'])
	for (const locale of config.nameLocales) {
		const counts = audit.locales[locale]
		assert.deepEqual([counts.set, counts.pack, counts.details, counts.relations], [ids.length, pools.get(config.slug).length, ids.length, ids.length])
	}
})

function example(total = 3) {
	const setId = 'P-Z'
	const base = 'https://images.example/en/tcgp/P-Z'
	const boosters = ['one', 'two', 'empty'].map(slug => ({
		id: `boo_P-Z-${slug}`, name: slug, logo: `${base}/boosters/${slug}/logo.webp`, artwork_front: `${base}/boosters/${slug}/artwork_front.webp`,
	}))
	const config = {
		setId, total, officialCount: 2, releaseDate: '2026-01-01', r2Origin: 'https://images.example',
		nameLocales: ['en'], ruleLocales: ['en'], setNames: { en: 'Set' }, nonPackIds: ['P-Z-002'],
		boosters: boosters.map(({ name }) => ({ slug: name, names: { en: name } })),
	}
	const set = { id: setId, name: 'Set', logo: `${base}/boosters/one/logo`, cardCount: { official: 2, total } }
	const cards = {}
	const rows = []
	const compiled = Array.from({ length: total }, (_, index) => {
		const localId = String(index + 1).padStart(3, '0')
		const id = `${setId}-${localId}`
		const packs = index === 0 ? boosters.slice(0, 2) : index === 1 ? [] : [boosters[1]]
		const brief = { id, localId, name: `Card ${localId}`, image: `${base}/${localId}` }
		const fields = { category: 'Trainer', rarity: 'None', trainerType: 'Item' }
		cards[id] = { ...fields, name: { en: brief.name }, effect: { en: 'Draw.' }, boosters: packs.map(pack => pack.name) }
		rows.push({
			...brief, set: { id: setId, name: set.name }, types: [], boosters: packs.map(({ id, name }) => ({ id, name })),
			...Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, { value }])),
		})
		return { ...brief, ...fields, set, boosters: packs, effect: 'Draw.', updated: '2026-01-01T00:00:00Z' }
	})
	const api = {
		languages: ['en'], translate: (field, value) => value, normalizeCanonicalName: name => name ?? '',
		getCompiledCards: () => compiled,
		getCompiledSets: () => [{ ...set, releaseDate: config.releaseDate, cards: rows, boosters }],
		getCardRelations: (locale, cardId) => ({ cardId, abilities: [], attacks: [] }),
		getCatalogSearchOptions: () => ({
			total, sets: [{ value: setId, count: total, label: set.name, releaseDate: config.releaseDate }],
			boosters: boosters.map(({ id, name }, index) => ({
				value: id, label: name, count: [1, total - 1, 0][index], set: { id: setId, name: set.name },
			})),
		}),
		searchCatalogCards(locale, query) {
			const page = Number(query.page)
			const filtered = rows.filter(row => (!query.booster || row.boosters.some(pack => pack.id === query.booster)) && (!query.q || row.name === query.q))
			return {
				items: filtered.slice((page - 1) * 100, page * 100),
				pagination: { page, pageSize: 100, total: filtered.length, totalPages: Math.ceil(filtered.length / 100) || 1 },
			}
		},
	}
	return { config, cards, api }
}

test('multi-pack search checks all pages, shared cards, empty pools and exclusions', async () => {
	const input = example(201)
	const result = await verifyPocketApi(input)
	assert.deepEqual(result.locales.en.packs, { one: 1, two: 200, empty: 0 })
	assert.deepEqual(result.nonPackIds, ['P-Z-002'])
	assert.equal(result.locales.en.details, 201)
	assert.equal(result.locales.en.relations, 201)
	input.config.nonPackIds = []
	await assert.rejects(verifyPocketApi(input), /nonPackIds mismatch/)
	input.config.nonPackIds = ['P-Z-002']
	input.cards['P-Z-001'].boosters = ['one', 'one']
	await assert.rejects(verifyPocketApi(input), /invalid boosters/)
})

test('duplicate page rows, missing localizations, wrong image and self-relations fail closed', async () => {
	const duplicate = example()
	const search = duplicate.api.searchCatalogCards
	duplicate.api.searchCatalogCards = (...args) => {
		const result = search(...args)
		result.items[1] = result.items[0]
		return result
	}
	await assert.rejects(verifyPocketApi(duplicate), /IDs/)
	const incomplete = example()
	delete incomplete.cards['P-Z-003'].effect.en
	await assert.rejects(verifyPocketApi(incomplete), /missing effect/)
	const missing = example()
	missing.config.imagesPolicy = { cardLocales: [] }
	await assert.rejects(verifyPocketApi(missing), /imageLocales/)
	const image = example()
	image.api.getCompiledCards()[0].image += '/high.webp'
	await assert.rejects(verifyPocketApi(image), /image/)
	const self = example()
	self.api.getCardRelations = (locale, cardId) => ({ cardId, attacks: [], abilities: [], sameName: { total: 1, items: [{ id: cardId }] } })
	await assert.rejects(verifyPocketApi(self), /sameName total/)
})

test('both HTTP targets must match all routes, except card update timestamps', async () => {
	const input = example()
	const { api } = input
	const origins = ['http://127.0.0.1:3000', 'https://example.org']
	let corrupt
	const request = async url => {
		const { origin, pathname, searchParams } = new URL(url)
		const route = pathname.slice('/v2/en/'.length)
		const body = route === 'cards/search/options' ? api.getCatalogSearchOptions()
			: route === 'cards/search' ? api.searchCatalogCards('en', Object.fromEntries(searchParams))
				: route === 'sets/P-Z' ? api.getCompiledSets()[0]
					: route.endsWith('/relations') ? api.getCardRelations('en', route.split('/')[1])
						: { ...api.getCompiledCards().find(card => card.id === route.slice(6)), updated: '2026-02-01T00:00:00Z' }
		if (origin === origins[1] && route === corrupt) body.extra = true
		return { status: 200, json: async () => body }
	}
	const options = { ...input, origins, request }
	assert.equal((await verifyPocketApi(options)).locales.en.updatedDifferences, 6)
	for (corrupt of ['cards/search/options', 'cards/search', 'sets/P-Z', 'cards/P-Z-002', 'cards/P-Z-003/relations']) {
		await assert.rejects(verifyPocketApi(options), /differs from local build/)
	}
	await assert.rejects(verifyPocketApi({ ...options, request: async () => ({ status: 404 }) }), /HTTP 404/)
})

test('site keys honor legacy routes, and the binding checks both SHA and actual index contents', () => {
	const old = { '001': { id: 'A1-001', localId: '001' }, wrong: { id: 'P-Z-001', localId: 'wrong' } }
	assert.deepEqual(routeGaps(['A1-001', 'P-Z-001', 'P-Z-002'], old, old), ['P-Z-001', 'P-Z-002'])
	const rows = example().api.searchCatalogCards('en', { page: 1 }).items
	const cards = Object.fromEntries(rows.map(({ id }) => [id, { types: [], category: 'Trainer', trainerType: 'Item' }]))
	const dataSha256 = filterDigest(rows.reverse())
	assert.throws(() => filterDigest([...rows, rows[0]]), /Duplicate/)
	const source = { repository: 'https://github.com/wsgtcyx/cards-database', head: 'a'.repeat(40), endpoint: '/v2/en/cards/search', dataSha256 }
	checkFilterIndex({ cards, source }, source.head, dataSha256)
	assert.throws(() => checkFilterIndex({ cards, source }, 'b'.repeat(40), dataSha256), /HEAD/)
	delete cards['P-Z-002']
	assert.throws(() => checkFilterIndex({ cards, source }, source.head, dataSha256), /Stale/)
})
