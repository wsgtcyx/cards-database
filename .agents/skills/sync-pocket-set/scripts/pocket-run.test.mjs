import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { renderReviewedSet } from '../../../../scripts/import-reviewed-pocket-set.mjs'
import { archive, checkpoints, inspectSet, replay } from './pocket-run.mjs'
import { expectedKeys, runR2 } from './r2.mjs'
import { cacheControl, sha256 } from './r2-curl.mjs'

const root = fileURLToPath(new URL('../../../../', import.meta.url))
const script = name => fileURLToPath(new URL(name, import.meta.url))

function workspace(context) {
	const run = fs.mkdtempSync(path.join(os.tmpdir(), 'pocket-run-'))
	context.after(() => fs.rmSync(run, { recursive: true, force: true }))
	return run
}

test('plan distinguishes a new set, an existing Promo and a partially synced site without writing', context => {
	assert.equal(inspectSet('EXAMPLE', root).next, 'research')
	assert.equal(inspectSet('P-C', root).next, 'reconcile-existing')
	assert.throws(() => inspectSet('../C2', root))
	const site = workspace(context)
	for (const dir of ['locales/card', 'data/decks']) fs.mkdirSync(path.join(site, dir), { recursive: true })
	fs.writeFileSync(path.join(site, 'locales/card/en.json'), '{"C2-001":{}}')
	fs.writeFileSync(path.join(site, 'data/decks/card-filter-index.json'), '{"source":{}}')
	const result = inspectSet('C2', root, site)
	assert.equal(result.next, 'reconcile-existing')
	assert.deepEqual(result.site.en, { cards: 1, aligned: false })
	assert.equal(result.production, 'unverified')
	assert.equal(inspectSet('EXAMPLE', root, site).postSlug, null)
	fs.mkdirSync(path.join(site, 'locales/post/early-preview'), { recursive: true })
	fs.writeFileSync(path.join(site, 'locales/post/early-preview/en.mdx'), 'Preview')
	assert.deepEqual(inspectSet('EXAMPLE', root, site, 'early-preview').post, ['en.mdx'])
	assert.throws(() => inspectSet('EXAMPLE', root, site, '../escape'))
	const directory = path.join(site, 'read-only')
	const status = spawnSync(process.execPath, [script('pocket-run.mjs'), 'status', '--set-id', 'C2', '--run', directory])
	assert.equal(status.status, 0)
	assert.equal(fs.existsSync(directory), false)
})

test('replay checks the archived release without inferring current production state', async () => {
	const result = await replay('C2', root)
	assert.equal(result.modules, 133)
	assert.equal(result.ocr, 1188)
	assert.equal(result.objects, 2394)
	assert.equal(result.production, 'unverified')
	const legacy = spawnSync(process.execPath, [script('import-metadata.mjs'), '--manifest', path.join(root, 'meta/pocket-source-reviews/C2/C2.manifest.json')])
	assert.notEqual(legacy.status, 0)
	assert.match(legacy.stderr.toString(), /import-reviewed-pocket-set/)
})

test('changed cards invalidate R2 approval and dependent stages while preserving independent images', context => {
	const run = workspace(context)
	const inspect = (stage, options) => checkpoints({ run, id: 'C2', stage, ...options }).status
	assert.throws(() => inspect('sources'), /evidence/)
	assert.throws(() => inspect('siteLive'), /binding/)
	assert.throws(() => inspect('skip'))
	for (const stage of Object.keys(inspect())) {
		const file = path.join(run, stage)
		fs.writeFileSync(file, 'checked')
		assert.equal(inspect(stage, { files: [file] })[stage], 'unchanged')
	}
	assert.throws(() => inspect(undefined, { id: 'C2a' }), /identity/)
	assert.throws(() => inspect(undefined, { apiOnly: true }), /scope/)
	const cards = path.join(run, 'cards')
	fs.writeFileSync(cards, 'new')
	const status = inspect()
	assert.deepEqual(status.cards.changed, [cards])
	assert.equal(status.images, 'unchanged')
	assert.deepEqual(status.r2.blocked, ['cards'])
	assert.deepEqual(status.apiLive.blocked, ['review'])
	assert.deepEqual(status.indexnow.blocked, ['siteLive'])
	assert.equal(inspect('cards', { files: [cards] }).apiLocal, 'upstream-changed')
	fs.unlinkSync(cards)
	assert.deepEqual(inspect().cards.changed, [cards])
})

test('API-only scope excludes web actions and still requires image verification and review', context => {
	const run = workspace(context)
	const { status } = checkpoints({ id: 'P-C', run, apiOnly: true })
	assert.deepEqual(status.review.blocked, ['apiLocal', 'r2'])
	assert.deepEqual(status.apiLive.blocked, ['review'])
	assert(!Object.hasOwn(status, 'siteLive') && !Object.hasOwn(status, 'indexnow'))
})

test('local candidate can be checked before R2 but cannot pass release review', context => {
	const run = workspace(context)
	const file = path.join(run, 'local')
	fs.writeFileSync(file, 'verified')
	const record = stage => checkpoints({ id: 'EXAMPLE', run, stage, files: [file] }).status
	for (const stage of ['sources', 'cards', 'images', 'apiLocal', 'siteLocal']) assert.equal(record(stage)[stage], 'unchanged')
	assert.throws(() => record('review'), /Recheck r2/)
})

test('new archive binds the exact reviewed inputs and refuses stale or duplicate evidence', async context => {
	const directory = workspace(context)
	const review = path.join(directory, 'meta/pocket-source-reviews/T1')
	const file = name => path.join(review, `T1.${name}.json`)
	const save = (name, data) => {
		const bytes = JSON.stringify(data)
		fs.writeFileSync(file(name), bytes)
		return sha256(bytes)
	}
	fs.mkdirSync(path.join(review, 'ocr/en'), { recursive: true })
	const config = {
		setId: 'T1', setFile: 'Test', total: 1, officialCount: 1, releaseDate: '2026-01-01',
		setNames: { en: 'Test' }, nameLocales: ['en'], ruleLocales: ['en'],
		boosters: [{ slug: 'one', names: { en: 'One' } }], r2Origin: 'https://game.pokemontcgpocket.app',
	}
	const manifest = {
		status: 'ready', set: { id: 'T1', file: 'Test', total: 1, boosters: [{ id: 'one' }] },
		metadata: { ruleLocales: ['en'] }, r2: { bucket: 'game', origin: config.r2Origin },
		images: { cardLanguages: { en: 'en' }, packLanguages: { en: 'en' }, expectedObjects: { cards: 2, boosters: 2, total: 4 } },
	}
	save('manifest', manifest)
	const chosen = { name: 'Item', effect: 'Draw.' }
	const cards = { 'T1-001': {
		name: { en: chosen.name }, effect: { en: chosen.effect }, category: 'Trainer', trainerType: 'Item',
		illustrator: 'Artist', rarity: 'One Diamond', boosters: ['one'],
	} }
	const audit = {
		schemaVersion: 1, setId: 'T1', passed: true, reviewedCardsSha256: sha256(JSON.stringify(cards)),
		counts: { cards: 1, locales: 1, findings: 0 }, findings: [], tokenChecks: { unresolved: 0 },
	}
	save('localization-audit', audit)
	save('canonical', { setId: 'T1', cards: [chosen] })
	save('localizations', { setId: 'T1', cards })
	const inputHashes = Object.fromEntries(['index', 'review', 'sources'].map(name => [name, save(name, { name })]))
	save('audit', { setId: 'T1', inputHashes, idsContinuous: true, counts: { cards: 1 }, passed: true, missingFields: [], unresolvedConflicts: [] })
	save('api-audit', {
		set: 'T1', mode: 'local', localHttpVerified: true, passed: true, sourceHead: 'a'.repeat(40),
		configSha256: save('source-config', config), reviewedCardsSha256: save('reviewed-raw', cards),
		locales: { en: { set: 1, details: 1, relations: 1, responsesSha256: sha256('verified') } },
	})
	for (const [relative, text] of Object.entries(renderReviewedSet(config, cards, audit))) {
		const target = path.join(directory, 'data/Pokémon TCG Pocket', relative)
		fs.mkdirSync(path.dirname(target), { recursive: true })
		fs.writeFileSync(target, text)
	}
	const body = Buffer.from('RIFF0000WEBPtest')
	const source = { sha256: sha256(body), bytes: body.length }
	const objects = [...expectedKeys(manifest)].map(key => ({ key, ...source }))
	save('r2-objects', objects)
	for (const { key } of objects) {
		fs.mkdirSync(path.dirname(path.join(directory, key)), { recursive: true })
		fs.writeFileSync(path.join(directory, key), body)
	}
	const artifact = 'ocr/en/001.json'
	const ocr = Buffer.from(JSON.stringify({
		cardId: 'T1-001', locale: 'en', sourceImageSha256: source.sha256, sourceImageBytes: source.bytes,
		pages: [{ pass: 'native', candidate: { name: 'Item' } }], chosen,
	}))
	fs.writeFileSync(path.join(review, artifact), ocr)
	const images = {
		schemaVersion: 2, setId: 'T1', sources: { fixture: 'https://example.org' },
		counts: { sourceCardImages: 1, mappedCardObjects: 2, ocrArtifacts: 1, boosterObjects: 2 },
		cards: [{ cardId: 'T1-001', locale: 'en', source: { ...source, url: 'https://example.org/card' }, outputs: objects.slice(0, 2),
			ocr: { artifact, bytes: ocr.length, sha256: sha256(ocr) } }],
		boosters: ['logo', 'artwork_front'].map((kind, index) => ({
			locale: 'en', slug: 'one', kind, source: { ...source, evidenceUrl: 'https://example.org/pack' }, output: objects[index + 2],
		})),
	}
	save('image-evidence', images)
	const probe = 'en/tcgp/A1/001/high.webp'
	save('probe', [{ ...source, key: probe }])
	const stored = new Set([probe])
	const connect = () => ({
		accountHash: sha256('account'),
		async request(method, key) {
			if (method === 'PUT') stored.add(key)
			return stored.has(key) ? { ...source, status: 200, etag: '"fixture"', webp: true, cacheControl, contentType: 'image/webp' } : { status: 404 }
		},
	})
	for (const mode of ['preflight', 'upload', 'verify']) await runR2(mode, {
		manifest: file('manifest'), objects: file('r2-objects'), root: directory, probe: file('probe'), run: review,
		'reviewed-cards': file('reviewed-raw'), audit: file('localization-audit'), 'image-evidence': file('image-evidence'), write: mode === 'upload',
	}, connect)
	save('review-bindings', [{ id: 'T1-002', cardId: 'T1-001', gameId: 'TR_10_000010_00' }])
	await assert.rejects(archive('T1', directory, true), /Conflicting card ID/)
	save('review-bindings', [{ cardId: 'T1-001', gameId: 'TR_10_000010_00' }])
	const base = `${config.r2Origin}/en/tcgp/T1`
	save('manifest', { ...manifest, imageBaseOverrides: { 'T1-001': { en: `${base}/001/${source.sha256.slice(0, 16)}` } } })
	await assert.rejects(archive('T1', directory), /Card image overrides disagree/)
	const assetUrls = { logo: { en: `${base}/boosters/one/logo-${source.sha256.slice(0, 16)}.webp` } }
	save('manifest', { ...manifest, imageEvidence: { boosters: [{ slug: 'one', assetUrls }] } })
	await assert.rejects(archive('T1', directory), /Booster image overrides disagree/)
	save('manifest', manifest)
	save('image-evidence', { ...images, changed: true })
	await assert.rejects(archive('T1', directory, true), /imageEvidenceHash/)
	save('image-evidence', images)
	assert.equal((await archive('T1', directory)).written, false)
	assert(!fs.existsSync(file('final-audit')))
	assert.equal((await archive('T1', directory, true)).written, true)
	assert.equal((await replay('T1', directory)).objects, 4)
	await assert.rejects(archive('T1', directory, true), /already exists/)
	fs.appendFileSync(path.join(review, artifact), ' ')
	await assert.rejects(replay('T1', directory), /changed/)
})
