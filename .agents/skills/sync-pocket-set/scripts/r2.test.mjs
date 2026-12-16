import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { EventEmitter } from 'node:events'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { PassThrough } from 'node:stream'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { expectedKeys, runR2 } from './r2.mjs'
import { cacheControl, fingerprint, requestObject, sha256 } from './r2-curl.mjs'

function write(file, value) {
	fs.mkdirSync(path.dirname(file), { recursive: true })
	fs.writeFileSync(file, Buffer.isBuffer(value) ? value : JSON.stringify(value))
}

const json = file => JSON.parse(fs.readFileSync(file))
const body = Buffer.from('RIFF0000WEBPpayload')
const etag = `"${'b'.repeat(32)}"`
const target = { bucket: 'game', origin: 'https://game.pokemontcgpocket.app' }

async function fixture(context, packLocale = 'pt-br') {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pocket-r2-'))
	context.after(() => fs.rmSync(root, { recursive: true, force: true }))
	const options = Object.fromEntries(['manifest', 'objects', 'probe', 'audit', 'reviewed-cards', 'image-evidence', 'run']
		.map(name => [name, path.join(root, name)]))
	const manifest = {
		status: 'ready', r2: target, set: { id: 'P-X', total: 1, boosters: [{ id: 'vol1' }] },
		metadata: { ruleLocales: ['ja'] },
		images: { cardLanguages: { 'ja-JP': 'ja' }, packLanguages: { [packLocale]: packLocale }, expectedObjects: { cards: 2, boosters: 2, total: 4 } },
	}
	const keys = [...expectedKeys(manifest)]
	const objects = keys.map(key => ({ key, bytes: body.length, sha256: sha256(body) }))
	for (const key of keys) write(path.join(root, key), body)
	const probe = { ...objects[0], key: 'en/tcgp/T1/001/high.webp' }
	write(options.probe, [probe])
	write(options.manifest, manifest)
	write(options.objects, objects)
	const cards = { 'P-X-001': { name: { ja: 'テスト' }, boosters: ['vol1'] } }
	write(options['reviewed-cards'], cards)
	fs.appendFileSync(options['reviewed-cards'], '\n')
	write(options.audit, {
		schemaVersion: 1, setId: 'P-X', passed: true, counts: { cards: 1, locales: 1, findings: 0 },
		tokenChecks: { unresolved: 0 }, findings: [], reviewedCardsSha256: sha256(JSON.stringify(cards)),
	})
	const source = { bytes: body.length, sha256: sha256(body) }
	const artifact = 'ocr/ja/001.json'
	const ocr = Buffer.from(JSON.stringify({
		cardId: 'P-X-001', locale: 'ja', sourceImageSha256: source.sha256, sourceImageBytes: source.bytes,
		chosen: { name: 'テスト' }, pages: [{ pass: 'native', candidate: { name: 'テスト' } }],
	}))
	write(path.join(root, artifact), ocr)
	write(options['image-evidence'], {
		schemaVersion: 2, setId: 'P-X', sources: { fixture: 'https://images.example/' },
		counts: { sourceCardImages: 1, mappedCardObjects: 2, ocrArtifacts: 1, boosterObjects: 2 },
		cards: [{
			cardId: 'P-X-001', locale: 'ja', source: { url: 'https://images.example/ja/001', ...source },
			outputs: objects.slice(0, 2), ocr: { artifact, bytes: ocr.length, sha256: sha256(ocr) },
		}],
		boosters: ['logo', 'artwork_front'].map((kind, index) => ({
			locale: packLocale, slug: 'vol1', kind, source: { evidenceUrl: 'https://images.example/pack', ...source }, output: objects[index + 2],
		})),
	})
	const stored = new Set([probe.key])
	const calls = []
	const valid = { status: 200, ...await fingerprint([body]), contentType: 'image/webp', cacheControl, etag }
	const overrides = new Map()
	const service = {
		accountHash: sha256('fixture'),
		async request(method, key, upload) {
			calls.push([method, key])
			if (overrides.has(method + key)) return overrides.get(method + key)
			if (method === 'PUT') {
				assert(!stored.has(key))
				assert.equal(sha256(fs.readFileSync(upload.file)), upload.sha256)
				stored.add(key)
			}
			return stored.has(key) ? valid : { status: 404 }
		},
	}
	const run = (mode, extra) => runR2(mode, { ...options, write: mode === 'upload', ...extra }, () => service)
	const puts = () => calls.filter(([method]) => method === 'PUT').length
	return { keys, objects, options, root, run, service, overrides, calls, puts, stored, valid, probe }
}

test('C2 replays all archived R2 evidence without credentials or a network request', async () => {
	const directory = fileURLToPath(new URL('../../../../meta/pocket-source-reviews/C2/', import.meta.url))
	const result = await runR2('replay', {
		manifest: path.join(directory, 'C2.manifest.json'), objects: path.join(directory, 'C2.r2-objects.json'),
	}, () => assert.fail('offline only'))
	assert.deepEqual(result, { mode: 'replay', setId: 'C2', objects: 2394, bytes: 103115508, local: false, online: false })
})

test('preflight covers exact locale, booster and card keys and checks the live probe first', async context => {
	const { options, keys, run, calls, probe, overrides, objects } = await fixture(context)
	assert.deepEqual(keys, ['ja/tcgp/P-X/001/high.webp', 'ja/tcgp/P-X/001/low.webp',
		'pt-br/tcgp/P-X/boosters/vol1/logo.webp', 'pt-br/tcgp/P-X/boosters/vol1/artwork_front.webp'])
	assert.equal((await run('preflight', { run: undefined })).missing, 4)
	assert(!fs.existsSync(options.run))
	assert.deepEqual(calls, [probe.key, ...keys].map(key => ['GET', key]))
	overrides.set('GET' + probe.key, { status: 403 })
	await assert.rejects(run('preflight'), /403/)
	write(options.objects, [...objects.slice(1), objects[1]])
	await assert.rejects(run('preflight'), /duplicate/)
	const manifest = json(options.manifest)
	manifest.r2.origin = 'https://invalid.example'
	write(options.manifest, manifest)
	await assert.rejects(run('preflight'), /target/)
})

test('versioned paths bind card high and both pack images to the actual SHA-256 prefix', async context => {
	const { options, objects, root, run, calls, valid, overrides } = await fixture(context)
	const manifest = json(options.manifest)
	const hash = sha256(body).slice(0, 16)
	const card = `ja/tcgp/P-X/001/${hash}`
	const pack = 'pt-br/tcgp/P-X/boosters/vol1'
	const url = key => `${target.origin}/${key}`
	const assetUrls = {
		logo: { 'pt-br': url(`${pack}/logo-${hash}.webp`) },
		artwork_front: { 'pt-br': url(`${pack}/artwork_front-${hash}.webp`) },
	}
	manifest.imageBaseOverrides = { 'P-X-001': { ja: url(card) } }
	manifest.imageEvidence = { boosters: [{ slug: 'vol1', assetUrls }] }
	const keys = [`${card}/high.webp`, `${card}/low.webp`, `${pack}/logo-${hash}.webp`, `${pack}/artwork_front-${hash}.webp`]
	assert.deepEqual([...expectedKeys(manifest)], keys)
	for (const wrong of [url(card).replace('game.', 'other.'), url(card).replace('/001/', '/002/'), url(card).replace('/ja/', '/en/'),
		url(card).replace(hash, 'a'.repeat(15)), url(card).replace(hash, 'F'.repeat(16)), `${url(card)}?q=1`, `${url(card)}/high.webp`]) {
		assert.throws(() => expectedKeys({ ...manifest, imageBaseOverrides: { 'P-X-001': { ja: wrong } } }))
	}
	for (const wrong of [url(keys[3]), url(keys[2]).replace('/vol1/', '/vol2/'), url(keys[2]).replace('game.', 'other.'),
		url(keys[2]).replace(hash, 'a'.repeat(17)), `${url(keys[2])}#x`]) {
		const invalid = structuredClone(manifest)
		invalid.imageEvidence.boosters[0].assetUrls.logo['pt-br'] = wrong
		assert.throws(() => expectedKeys(invalid))
	}
	write(options.manifest, manifest)
	const low = Buffer.from('RIFF0000WEBPlow')
	const prepared = objects.map((item, index) => ({ ...item, key: keys[index] }))
	Object.assign(prepared[1], { bytes: low.length, sha256: sha256(low) })
	for (const [index, key] of keys.entries()) write(path.join(root, key), index === 1 ? low : body)
	for (const index of [0, 2, 3]) {
		const invalid = structuredClone(prepared)
		Object.assign(invalid[index], { bytes: low.length, sha256: sha256(low) })
		write(path.join(root, keys[index]), low)
		write(options.objects, invalid)
		await assert.rejects(run('preflight'), /SHA-256/)
		write(path.join(root, keys[index]), body)
	}
	assert.deepEqual(calls, [])
	write(options.objects, prepared)
	const evidence = json(options['image-evidence'])
	evidence.cards[0].outputs = prepared.slice(0, 2)
	evidence.boosters.forEach((row, index) => { row.output = prepared[index + 2] })
	write(options['image-evidence'], evidence)
	await run('preflight')
	assert.equal((await run('upload')).created, 4)
	for (const method of ['GET', 'CDN']) overrides.set(method + keys[1], { ...valid, ...await fingerprint([low]) })
	assert.equal((await run('verify')).readback, 4)
	const script = fileURLToPath(new URL('./r2.mjs', import.meta.url))
	const args = Object.entries(options).flatMap(([field, value]) => [`--${field}`, value])
	assert.equal(JSON.parse(execFileSync(process.execPath, [script, 'replay', ...args, '--root', root])).objects, 4)
	fs.appendFileSync(options['image-evidence'], '\n')
	await assert.rejects(run('replay'), /imageEvidenceHash/)
	await assert.rejects(run('verify'), /imageEvidenceHash/)
})

test('any unknown presence or existing object without receipt blocks writes even with a stale .ok', async context => {
	const { keys, options, run, overrides, valid, puts } = await fixture(context)
	const last = keys.at(-1)
	write(path.join(options.run, 'receipts', `${last}.ok`), valid)
	for (const status of [403, 429, 503, 200]) {
		overrides.set('GET' + last, { ...valid, status })
		await assert.rejects(run('preflight'), /HTTP|receipt/)
	}
	overrides.clear()
	await run('preflight')
	overrides.set('GET' + last, valid)
	await assert.rejects(run('upload'), /missing receipt/)
	assert.equal(puts(), 0)
})

test('upload fails closed on changed scope, evidence, file, account or localization gate', async context => {
	const { options, run, root, keys, service, puts } = await fixture(context)
	await run('preflight')
	await assert.rejects(run('upload', { write: false }), /--write/)
	await assert.rejects(run('upload', { audit: undefined }), /--audit/)
	await assert.rejects(run('upload', { 'reviewed-cards': undefined }), /--reviewed-cards/)
	await assert.rejects(run('upload', { 'image-evidence': undefined }), /--image-evidence/)
	write(path.join(root, keys[0]), Buffer.from('RIFF0000WEBPchanged'))
	await assert.rejects(run('upload'), /local/)
	write(path.join(root, keys[0]), body)
	const original = service.accountHash
	service.accountHash = sha256('other')
	await assert.rejects(run('upload'), /accountHash/)
	service.accountHash = original
	fs.appendFileSync(options.objects, '\n')
	await assert.rejects(run('upload'), /listHash/)
	write(options.objects, json(options.objects))
	fs.appendFileSync(options.manifest, '\n')
	await assert.rejects(run('upload'), /manifestHash/)
	assert.equal(puts(), 0)
})

test('upload rejects stale reviews and mismatched card, OCR or pack evidence before any remote access', async context => {
	const { options, run, calls } = await fixture(context)
	await run('preflight')
	calls.length = 0
	const audit = json(options.audit)
	const cards = json(options['reviewed-cards'])
	const evidence = json(options['image-evidence'])
	write(options.audit, { ...audit, reviewedCardsSha256: sha256('forged') })
	await assert.rejects(run('upload'), /reviewedCardsSha256/)
	write(options.audit, audit)
	write(options['reviewed-cards'], { 'P-X-002': cards['P-X-001'] })
	await assert.rejects(run('upload'), /reviewedCardsSha256/)
	for (const other of [{ 'P-X-002': cards['P-X-001'] }, { 'P-X-001': { ...cards['P-X-001'], name: { ja: '別のカード' } } }]) {
		write(options['reviewed-cards'], other)
		write(options.audit, { ...audit, reviewedCardsSha256: sha256(JSON.stringify(other)) })
		await assert.rejects(run('upload'), /P-X-001/)
	}
	write(options.audit, audit)
	write(options['reviewed-cards'], cards)
	for (const change of [
		data => { data.setId = 'T2' },
		data => { data.counts.mappedCardObjects++ },
		data => { data.cards[0].cardId = 'P-X-002' },
		data => { data.cards[0].locale = 'en' },
		data => { data.cards[0].outputs[1] = data.cards[0].outputs[0] },
		data => { data.cards[0].outputs[1].sha256 = sha256('different') },
		data => { data.cards[0].outputs[0].bytes-- },
		data => { data.cards[0].source.sha256 = sha256('different') },
		data => { data.cards[0].source.sourceLocale = 'en' },
		data => { data.cards[0].ocr.sha256 = sha256('different') },
		data => { data.cards[0].ocr.artifact = 'ocr/en/001.json' },
		data => { delete data.cards[0].ocr; data.counts.ocrArtifacts = 0 },
		data => { data.boosters.pop() },
		data => { data.boosters[0].slug = 'vol2' },
		data => { data.boosters[0].locale = 'de' },
		data => { data.boosters[0].source.languageFallback = true },
		data => { data.boosters[1] = data.boosters[0] },
		data => { data.boosters[1].output.sha256 = sha256('different') },
	]) {
		const changed = structuredClone(evidence)
		change(changed)
		write(options['image-evidence'], changed)
		await assert.rejects(run('upload'), /evidence|OCR|P-X-001/i, change.toString())
	}
	assert.deepEqual(calls, [])
})

test('upload consumes the image evidence builder output for a promo with separate OCR input', async context => {
	const { options, root, run, objects } = await fixture(context, 'ja')
	const source = Buffer.from('original card')
	write(path.join(root, 'cards/001.png'), source)
	write(path.join(root, 'originals/001.png'), body)
	write(path.join(root, 'ja.webp'), body)
	write(path.join(root, 'artwork.webp'), body)
	write(path.join(root, 'prepared.json'), { objects })
	write(path.join(root, 'bindings.json'), [{
		id: 'P-X-001', locale: 'ja', gameId: 'PK_001', ocr: 'ocr/ja/001.json', ocrSource: 'https://images.example/ocr',
		ocrSha256: sha256(body), sourceSha256: sha256(source), highSha256: objects[0].sha256,
	}])
	write(path.join(root, 'config.json'), {
		setId: 'P-X', total: 1, imageEvidence: {
			sourceCardUrlTemplate: 'https://images.example/{locale}/{localId}', sources: { fixture: 'https://images.example/' },
			locales: { ja: { dir: 'cards', ocrDir: 'originals', sourceLocale: 'ja' } },
			ocrLocales: ['ja'], ocrBindings: 'bindings.json',
			boosters: [{
				slug: 'vol1', logoRoot: '.', logoEvidenceUrl: 'https://images.example/logo',
				artworkFile: 'artwork.webp', artworkEvidenceUrl: 'https://images.example/artwork', artworkLanguageNeutral: true,
			}],
		},
	})
	const builder = fileURLToPath(new URL('../../merge-pocket-card-sources/scripts/build-localized-image-evidence.mjs', import.meta.url))
	execFileSync(process.execPath, [builder, '--set-id', 'P-X', '--total', '1', '--source-root', root, '--ocr-root', path.join(root, 'ocr'),
		'--config', path.join(root, 'config.json'), '--r2-manifest', path.join(root, 'prepared.json'), '--output', options['image-evidence']])
	await run('preflight')
	const evidence = json(options['image-evidence'])
	evidence.cards[0].ocr.highSha256 = sha256('different')
	write(options['image-evidence'], evidence)
	await assert.rejects(run('upload'), /OCR/)
	evidence.cards[0].ocr.highSha256 = objects[0].sha256
	write(options['image-evidence'], evidence)
	assert.equal((await run('upload')).created, 4)
})

test('412 stops the batch, resume rechecks receipts, source and public bytes before any new PUT', async context => {
	const { keys, options, run, overrides, puts, valid } = await fixture(context)
	await run('preflight')
	overrides.set('PUT' + keys[0], { status: 412 })
	await assert.rejects(run('upload'), /412/)
	assert(!fs.existsSync(path.join(options.run, 'P-X.r2-upload.json')))
	const receipt = path.join(options.run, 'receipts', `${keys[1]}.json`)
	const original = json(receipt)
	write(receipt, { ...original, preflightHash: sha256('different') })
	await assert.rejects(run('upload'), /preflightHash/)
	write(receipt, original)
	overrides.clear()
	for (const [file, field] of [['audit', 'auditHash'], ['reviewed-cards', 'reviewedCardsHash'], ['image-evidence', 'imageEvidenceHash']]) {
		const bytes = fs.readFileSync(options[file])
		assert.equal(original[field], sha256(bytes))
		fs.appendFileSync(options[file], '\n')
		await assert.rejects(run('upload'), new RegExp(field))
		write(options[file], bytes)
	}
	overrides.set('GET' + keys[1], { ...valid, sha256: sha256('different') })
	await assert.rejects(run('upload'), /SHA-256/)
	overrides.clear()
	overrides.set('CDN' + keys[1], { ...valid, cacheControl: 'public, max-age=31536000' })
	await assert.rejects(run('upload'), /metadata/)
	assert.equal(puts(), 4)
	overrides.clear()
	assert.equal((await run('upload')).created, 1)
	assert.equal(puts(), 5)
})

test('Promo growth replays the previous archive independently and reuses only identical live keys', async context => {
	const { options, root, run, service, objects, keys, overrides, valid, calls, puts } = await fixture(context)
	await run('preflight')
	await run('upload')
	await run('verify')
	const previous = options.run
	const next = { previous, run: path.join(root, 'second') }
	const archivedManifest = path.join(previous, 'P-X.manifest.json')
	const archivedList = path.join(previous, 'P-X.r2-objects.json')
	fs.copyFileSync(options.manifest, archivedManifest)
	fs.copyFileSync(options.objects, archivedList)
	const manifest = json(options.manifest)
	manifest.set.total = 2
	manifest.images.expectedObjects = { cards: 4, boosters: 2, total: 6 }
	write(options.manifest, manifest)
	const added = objects.slice(0, 2).map(item => ({ ...item, key: item.key.replace('/001/', '/002/') }))
	for (const { key } of added) write(path.join(root, key), body)
	const expanded = [...added, ...objects.toReversed()]
	write(options.objects, expanded)
	const cards = json(options['reviewed-cards'])
	cards['P-X-002'] = cards['P-X-001']
	write(options['reviewed-cards'], cards)
	const audit = json(options.audit)
	audit.counts.cards = 2
	audit.reviewedCardsSha256 = sha256(JSON.stringify(cards))
	write(options.audit, audit)
	const evidence = json(options['image-evidence'])
	const artifact = 'ocr/ja/002.json'
	const ocr = Buffer.from(JSON.stringify({ ...json(path.join(root, 'ocr/ja/001.json')), cardId: 'P-X-002' }))
	write(path.join(root, artifact), ocr)
	evidence.cards.push({ ...evidence.cards[0], cardId: 'P-X-002', outputs: added, ocr: { artifact, bytes: ocr.length, sha256: sha256(ocr) } })
	evidence.counts = { sourceCardImages: 2, mappedCardObjects: 4, boosterObjects: 2, ocrArtifacts: 2 }
	write(options['image-evidence'], evidence)
	const original = service.accountHash
	service.accountHash = sha256('other')
	await assert.rejects(run('preflight', next), /accountHash/)
	service.accountHash = original
	const old = json(archivedManifest)
	write(archivedManifest, { ...old, r2: { ...target, bucket: 'other' } })
	await assert.rejects(run('preflight', next), /target/)
	write(archivedManifest, old)
	fs.appendFileSync(archivedList, '\n')
	await assert.rejects(run('preflight', next), /listHash/)
	write(archivedList, objects)
	const finalAudit = path.join(previous, 'P-X.final-audit.json')
	write(finalAudit, { set: 'P-X', passed: true, sha256: {} })
	await assert.rejects(run('preflight', next), /Unbound historical/)
	fs.unlinkSync(finalAudit)
	const oldPreflight = path.join(previous, 'P-X.r2-preflight.json')
	const saved = fs.readFileSync(oldPreflight)
	write(oldPreflight, { ...JSON.parse(saved), accountHash: undefined, schemaVersion: undefined })
	await assert.rejects(run('preflight', next), /account/i)
	write(oldPreflight, saved)
	const other = Buffer.from('RIFF0000WEBPother')
	write(path.join(root, keys[0]), other)
	write(options.objects, expanded.map(item => item.key === keys[0] ? { ...item, bytes: other.length, sha256: sha256(other) } : item))
	await assert.rejects(run('preflight', next), /receipt/)
	write(path.join(root, keys[0]), body)
	write(options.objects, expanded)
	overrides.set('GET' + added[0].key, valid)
	await assert.rejects(run('preflight', next), /receipt/)
	overrides.clear()
	for (const method of ['GET', 'CDN']) {
		overrides.set(method + keys[0], { ...valid, sha256: sha256('changed') })
		await assert.rejects(run('preflight', next), /SHA-256/)
		overrides.clear()
	}
	assert.equal(puts(), 4)
	calls.length = 0
	assert.equal((await run('preflight', next)).missing, 2)
	assert.equal((await run('upload', next)).created, 2)
	assert.deepEqual(calls.filter(([method]) => method === 'PUT').map(([, key]) => key).sort(), added.map(item => item.key).sort())
	assert.equal((await run('verify', next)).public, 6)
	assert.equal((await run('replay', next)).objects, 6)
})

test('verify validates earlier results and both live channels before filling only missing reports', async context => {
	const { keys, options, run, overrides, valid, puts } = await fixture(context)
	await run('preflight')
	await run('upload')
	await run('verify')
	const source = path.join(options.run, 'P-X.r2-readback.json')
	const cdn = path.join(options.run, 'P-X.r2-public.json')
	const original = fs.readFileSync(source)
	fs.unlinkSync(cdn)
	for (const change of [
		report => { report.accountHash = sha256('other') },
		report => { report.uploadHash = sha256('other') },
		report => { report.reviewedCardsHash = sha256('other') },
		report => { report.results[0].key = keys[1] },
		report => { report.results[0].etag = '"other"' },
		report => { report.results[0].webp = false },
		report => { report.results[0].bytes++ },
		report => { report.results[0].cacheControl = 'private' },
	]) {
		const changed = JSON.parse(original)
		change(changed)
		write(source, changed)
		await assert.rejects(run('verify'), /binding|expected|ETag|SHA-256|metadata|invalid readback/)
		assert.deepEqual(json(source), changed)
		assert(!fs.existsSync(cdn))
	}
	write(source, original)
	for (const method of ['GET', 'CDN']) {
		overrides.set(method + keys[0], { ...valid, sha256: sha256('changed') })
		await assert.rejects(run('verify'), /SHA-256/)
		assert(!fs.existsSync(cdn))
		overrides.clear()
	}
	assert.equal((await run('verify')).public, 4)
	assert.deepEqual(fs.readFileSync(source), original)
	const publicBytes = fs.readFileSync(cdn)
	fs.unlinkSync(source)
	overrides.set('CDN' + keys[0], { ...valid, etag: '"other"' })
	await assert.rejects(run('verify'), /ETag/)
	assert(!fs.existsSync(source))
	overrides.clear()
	await run('verify')
	const recovered = fs.readFileSync(source)
	await run('verify')
	assert.deepEqual(fs.readFileSync(source), recovered)
	assert.deepEqual(fs.readFileSync(cdn), publicBytes)
	assert.equal(puts(), 4)
	assert.equal((await run('replay')).online, false)
})

test('full GET rejects partial data, incorrect metadata and changed payloads on either channel', async context => {
	const { keys, options, root, run, overrides, valid, stored, puts } = await fixture(context)
	await run('preflight')
	await run('upload')
	for (const method of ['GET', 'CDN']) {
		for (const change of [{ status: 206 }, { bytes: 12 }, { sha256: sha256('bad') }, { webp: false },
			{ contentType: 'text/plain' }, { cacheControl: `${cacheControl}, no-store` }]) {
			overrides.set(method + keys.at(-1), { ...valid, ...change })
			await assert.rejects(run('verify'), /206|SHA-256|metadata/)
		}
		overrides.clear()
	}
	assert.equal((await run('verify')).public, 4)
	assert.equal((await run('replay', { root })).online, false)
	const repair = { previous: options.run, run: path.join(root, 'repair') }
	stored.delete(keys[0])
	assert.equal((await run('preflight', repair)).missing, 1)
	assert.equal((await run('upload', repair)).created, 1)
	assert.equal(puts(), 5)
	const report = path.join(options.run, 'P-X.r2-public.json')
	const data = json(report)
	data.results[1].sha256 = sha256('bad')
	write(report, data)
	await assert.rejects(run('replay'), /invalid readback/)
})

test('curl uses conditional creation, redacts auth and streams complete bodies across chunk boundaries', async () => {
	const requests = []
	const create = (name, args, options) => {
		assert.equal(name, 'curl')
		assert.deepEqual(Object.keys(options.env), ['PATH'])
		const child = Object.assign(new EventEmitter(), { stdin: new PassThrough(), stdout: new PassThrough(), stderr: new PassThrough() })
		const call = { args, stdin: '' }
		requests.push(call)
		child.stdin.on('data', chunk => { call.stdin += chunk })
		child.stdin.on('end', () => {
			child.stdout.write(body.subarray(0, 2))
			child.stdout.end(body.subarray(2))
			child.stderr.end(JSON.stringify({ status: 200, headers: { 'content-type': ['image/webp'], 'cache-control': [cacheControl], etag: [etag] } }))
			child.emit('close', 0)
		})
		return child
	}
	const send = method => requestObject(method, 'item', { file: 'fixture.webp', sha256: sha256(body), md5: 'mock' },
		'https://origin.example', 'https://public.example', 'fake-s3-config', create)
	await send('PUT')
	const uploaded = requests[0]
	assert(uploaded.args.includes('If-None-Match: *'))
	assert(uploaded.args.includes('--aws-sigv4'))
	assert(!uploaded.args.join(' ').includes('fake-s3-config'))
	assert.equal(uploaded.stdin, 'fake-s3-config')
	for (const method of ['GET', 'CDN']) {
		const result = await send(method)
		assert.equal(result.sha256, sha256(body))
		assert.equal(result.webp, true)
		assert.equal(result.bytes, body.length)
		assert(!requests.at(-1).args.includes('--range'))
	}
	assert.equal(requests.at(-1).stdin, '')
	assert(!requests.at(-1).args.includes('--aws-sigv4'))
})
