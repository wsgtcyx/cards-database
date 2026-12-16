import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import { execFile } from 'node:child_process'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import test from 'node:test'

const exec = promisify(execFile)
const script = path.join(path.dirname(fileURLToPath(import.meta.url)), 'build-localized-image-evidence.mjs')
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex')
const object = key => ({ key, bytes: key.length, sha256: hash(key) })

async function fixture(context, setId, languages) {
	const root = await mkdtemp(path.join(os.tmpdir(), 'image-mapping-test-'))
	context.after(() => rm(root, { recursive: true, force: true }))
	const locales = {}
	for (const locale of languages) {
		locales[locale] = { dir: locale, sourceLocale: locale }
		await mkdir(path.join(root, locale))
		await writeFile(path.join(root, locale, '001.png'), `${locale} card`)
	}
	const config = {
		setId, total: 1, r2Origin: 'https://assets.example',
		imageEvidence: { locales, sources: {}, sourceCardUrlTemplate: 'https://images.example/{locale}/{localId}', boosters: [] },
	}
	const build = async objects => {
		await writeFile(path.join(root, 'config.json'), JSON.stringify(config))
		await writeFile(path.join(root, 'prepared.json'), JSON.stringify({ objects }))
		await exec(process.execPath, [script, '--set-id', setId, '--total', '1', '--source-root', '.', '--ocr-root', '.',
			'--r2-manifest', 'prepared.json', '--config', 'config.json', '--output', 'evidence.json'], { cwd: root })
		return JSON.parse(await readFile(path.join(root, 'evidence.json'), 'utf8'))
	}
	return { config, root, build }
}

test('per-language booster evidence uses each local file and URL and rejects implicit fallback', async context => {
	const languages = ['en', 'ko']
	const { config, root, build } = await fixture(context, 'T1', languages)
	const booster = { slug: 'pack', logoRoot: '.', artworkFile: {}, artworkEvidenceUrl: {}, logoEvidenceUrl: {} }
	config.imageEvidence.boosters = [booster]
	const objects = []
	for (const locale of languages) {
		booster.artworkFile[locale] = `${locale}-pack.webp`
		booster.artworkEvidenceUrl[locale] = `https://images.example/${locale}/pack`
		booster.logoEvidenceUrl[locale] = `https://images.example/${locale}/logo`
		await writeFile(path.join(root, booster.artworkFile[locale]), `${locale} artwork`)
		await writeFile(path.join(root, `${locale}.webp`), `${locale} logo`)
		for (const file of ['001/high', '001/low', 'boosters/pack/logo', 'boosters/pack/artwork_front']) {
			objects.push(object(`${locale}/tcgp/T1/${file}.webp`))
		}
	}
	const result = await build(objects)
	assert.equal(result.counts.boosterObjects, 4)
	for (const { kind, locale, source } of result.boosters) {
		const logo = kind === 'logo'
		assert.equal(source.sha256, hash(`${locale} ${logo ? 'logo' : 'artwork'}`))
		assert.equal(source.evidenceUrl, `https://images.example/${locale}/${logo ? 'logo' : 'pack'}`)
		if (!logo) assert.equal(source.languageNeutral, false)
	}
	for (const field of ['artworkFile', 'artworkEvidenceUrl', 'logoEvidenceUrl']) {
		const value = booster[field].ko
		delete booster[field].ko
		await assert.rejects(build(objects), /ko/)
		booster[field].ko = value
	}
	booster.artworkFile = 'en-pack.webp'
	booster.artworkEvidenceUrl = 'https://images.example/shared'
	await assert.rejects(build(objects), /artworkLanguageNeutral/)
	booster.artworkLanguageNeutral = true
	assert((await build(objects)).boosters.filter(row => row.kind === 'artwork_front').every(row => row.source.languageNeutral))
	config.imageEvidence.boosters = []
	await assert.rejects(build(objects), /boosters/)
})

test('non-pack promos accept only content versions bound to the original card path and high digest', async context => {
	const { config, build } = await fixture(context, 'P-X', ['ja'])
	config.boosters = []
	const high = hash('encoded high.webp')
	const prefix = 'ja/tcgp/P-X/001'
	const version = high.slice(0, 16)
	const base = `${config.r2Origin}/${prefix}/${version}`
	const objects = [{ ...object(`${prefix}/${version}/high.webp`), sha256: high }, object(`${prefix}/${version}/low.webp`)]
	const overrides = { ja: base }
	config.imageBaseOverrides = { 'P-X-001': overrides }
	const result = await build(objects)
	assert.deepEqual(result.boosters, [])
	assert.equal(result.counts.boosterObjects, 0)
	assert.equal(result.cards[0].source.sha256, hash('ja card'))
	assert.deepEqual(result.cards[0].outputs, objects)
	for (const invalid of [
		base.replace('assets.example', 'assets.example.evil'), base.replace('https:', 'http:'),
		base.replace('/ja/', '/en/'), base.replace('P-X', 'P-Y'), base.replace('/001/', '/002/'),
		base.replace('/ja/', '/another/../ja/'), `${base}?key=fixture`, `${base}#x`, `${base}/extra`,
		base.replace(version, `hd-${version.slice(0, 12)}`),
	]) {
		overrides.ja = invalid
		await assert.rejects(build(objects), /override|HD source/)
	}
	overrides.ja = base
	await assert.rejects(build([{ ...objects[0], sha256: hash('changed') }, objects[1]]), /version/)
	await assert.rejects(build([{ ...objects[0], sha256: version }, objects[1]]), /version/)
	config.boosters = [{ slug: 'not-empty' }]
	await assert.rejects(build(objects), /boosters/)
})

test('image evidence derives locales, OCR coverage, boosters, and object counts from set config', async context => {
	const root = await mkdtemp(path.join(os.tmpdir(), 'image-evidence-test-'))
	context.after(() => rm(root, { recursive: true, force: true }))
	const sourceRoot = path.join(root, 'sources')
	const ocrRoot = path.join(root, 'ocr')
	const logoRoot = path.join(root, 'logos')
	await Promise.all([
		mkdir(path.join(sourceRoot, 'images-en'), { recursive: true }),
		mkdir(path.join(sourceRoot, 'images-fr'), { recursive: true }),
		mkdir(path.join(ocrRoot, 'en'), { recursive: true }),
		mkdir(logoRoot, { recursive: true }),
	])
	const englishImage = Buffer.from('english-card')
	await writeFile(path.join(sourceRoot, 'images-en', '001.png'), englishImage)
	await writeFile(path.join(sourceRoot, 'images-fr', '001.png'), Buffer.from('french-card'))
	await writeFile(path.join(logoRoot, 'en.webp'), Buffer.from('english-logo'))
	await writeFile(path.join(logoRoot, 'fr.webp'), Buffer.from('french-logo'))
	await writeFile(path.join(root, 'artwork.webp'), Buffer.from('neutral-artwork'))
	const ocrFile = path.join(ocrRoot, 'en', '001.json')
	const original = {
		cardId: 'T1-001',
		locale: 'en',
		sourceImageSha256: crypto.createHash('sha256').update(englishImage).digest('hex'),
		pages: [{ candidate: { name: 'Card' } }],
	}
	await writeFile(ocrFile, JSON.stringify(original))
	const keys = ['en', 'fr'].flatMap(locale => [
		`${locale}/tcgp/T1/001/high.webp`,
		`${locale}/tcgp/T1/001/low.webp`,
		`${locale}/tcgp/T1/boosters/fresh-pack/logo.webp`,
		`${locale}/tcgp/T1/boosters/fresh-pack/artwork_front.webp`,
	])
	const manifest = path.join(root, 'manifest.json')
	await writeFile(manifest, JSON.stringify({ objects: keys.map(object) }))
	const config = path.join(root, 'config.json')
	await writeFile(config, JSON.stringify({
		setId: 'T1',
		total: 1,
		r2Origin: 'https://assets.example',
		imageEvidence: {
			sourceSetId: 999,
			sourceCardUrlTemplate: 'https://images.example/{sourceSetId}/{number}_{sourceLocale}.png',
			locales: {
				en: { dir: 'images-en', sourceLocale: 'en' },
				fr: { dir: 'images-fr', sourceLocale: 'fr' },
			},
			ocrLocales: ['en'],
			sources: { fixture: { attribution: 'https://images.example/', license: 'fixture' } },
			boosters: [{
				slug: 'fresh-pack',
				logoRoot: 'logos',
				logoEvidenceUrl: 'https://images.example/set/999',
				artworkFile: 'artwork.webp',
				artworkEvidenceUrl: 'https://images.example/artwork/fresh-pack',
				artworkLanguageNeutral: true,
			}],
		},
	}))
	const output = path.join(root, 'evidence.json')
	await exec(process.execPath, [script, '--set-id', 'T1', '--total', '1', '--source-root', sourceRoot, '--ocr-root', ocrRoot, '--r2-manifest', manifest, '--config', config, '--output', output])
	const evidence = JSON.parse(await readFile(output, 'utf8'))
	assert.deepEqual(evidence.counts, { sourceCardImages: 2, mappedCardObjects: 4, ocrArtifacts: 1, boosterObjects: 4 })
	assert.equal(evidence.cards[0].source.url, 'https://images.example/999/1_en.png')
	assert.deepEqual([...new Set(evidence.boosters.map(item => item.slug))], ['fresh-pack'])
	assert.equal(JSON.stringify(evidence).includes('team-rockets-ambition'), false)
	const selected = JSON.parse(await readFile(config, 'utf8'))
	const hdKey = 'fr/tcgp/T1/001/hd-0123456789ab/high.webp'
	const hdBytes = Buffer.from('official native face')
	await writeFile(path.join(root, 'official.png'), hdBytes)
	const hdSource = { file: 'official.png', sourcePage: 'https://official.example/press', sha256: crypto.createHash('sha256').update(hdBytes).digest('hex'), bytes: hdBytes.length, width: 734, height: 1024 }
	selected.imageBaseOverrides = { 'T1-001': { fr: 'https://assets.example/fr/tcgp/T1/001/hd-0123456789ab' } }
	selected.imageEvidence.hdManifest = 'hd.json'
	await writeFile(path.join(root, 'hd.json'), JSON.stringify({ setId: 'T1', objects: [{ key: hdKey, sourceLocale: 'fr', source: hdSource }] }))
	await writeFile(config, JSON.stringify(selected))
	const hdKeys = keys.map(key => key.startsWith('fr/tcgp/T1/001/') ? key.replace('/001/', '/001/hd-0123456789ab/') : key)
	await writeFile(manifest, JSON.stringify({ objects: hdKeys.map(object) }))
	const args = [script, '--set-id', 'T1', '--total', '1', '--source-root', sourceRoot, '--ocr-root', ocrRoot, '--r2-manifest', manifest, '--config', config, '--hd-source-root', root, '--output', output]
	const emptyNative = [{ pass: 'native', candidate: { name: null }, lines: [{ text: '  ' }] }, { pass: 'second', candidate: { name: 'Card' } }]
	await writeFile(ocrFile, JSON.stringify({ ...original, pages: emptyNative }))
	await assert.rejects(exec(process.execPath, args), /missing full-image OCR/)
	await writeFile(ocrFile, JSON.stringify(original))
	await exec(process.execPath, args)
	const upgraded = JSON.parse(await readFile(output, 'utf8'))
	assert.equal(upgraded.cards[1].source.sha256, hdSource.sha256)
	assert.equal(upgraded.cards[1].source.url, hdSource.sourcePage)
	assert.equal(upgraded.cards[1].outputs[0].key, hdKey)
	const ocrImage = Buffer.from('independent english face')
	await mkdir(path.join(sourceRoot, 'ocr-en'))
	await writeFile(path.join(sourceRoot, 'ocr-en', '001.jpg'), ocrImage)
	const artifact = { cardId: 'T1-001', locale: 'en', sourceImageSha256: hash(ocrImage), sourceImageBytes: ocrImage.length, chosen: { name: 'Card' }, pages: [{ pass: 'native', candidate: { name: 'Card' } }] }
	await writeFile(ocrFile, JSON.stringify(artifact))
	await assert.rejects(exec(process.execPath, args), /OCR evidence is not bound/)
	selected.imageEvidence.locales.en.ocrDir = 'ocr-en'
	await writeFile(config, JSON.stringify(selected))
	await assert.rejects(exec(process.execPath, args), /explicit ocrBindings/)
	selected.imageEvidence.ocrBindings = 'bindings.json'
	await writeFile(config, JSON.stringify(selected))
	const binding = {
		id: 'T1-001', gameId: 'PK_11_010', locale: 'en', ocr: 'ocr/en/001.json',
		ocrSource: 'https://independent.example/1.jpg', ocrSha256: hash(ocrImage),
		sourceSha256: hash(englishImage), highSha256: object(keys[0]).sha256,
	}
	const saveBinding = row => writeFile(path.join(root, 'bindings.json'), JSON.stringify([row]))
	for (const invalid of [
		{ id: 'T1-002' }, { locale: 'de' }, { ocr: 'ocr/en/002.json' }, { gameId: '' },
		{ ocrSource: null }, { ocrSource: `${binding.ocrSource}?token=fake` },
		{ sourceSha256: hash(ocrImage) }, { highSha256: hash(englishImage) }, { ocrSha256: hash(englishImage) },
	]) {
		await saveBinding({ ...binding, ...invalid })
		await assert.rejects(exec(process.execPath, args), /OCR binding mismatch|invalid OCR source URL/)
	}
	await saveBinding(binding)
	for (const pages of [[{ pass: 'second' }], emptyNative, [{ pass: 'native', crop: { left: 0 }, candidate: { name: 'Card' } }]]) {
		await writeFile(ocrFile, JSON.stringify({ ...artifact, pages }))
		await assert.rejects(exec(process.execPath, args), /missing full-image OCR/)
	}
	await writeFile(ocrFile, JSON.stringify({ ...artifact, sourceImageBytes: 0 }))
	await assert.rejects(exec(process.execPath, args), /OCR evidence is not bound/)
	await writeFile(ocrFile, JSON.stringify(artifact))
	await exec(process.execPath, args)
	const independent = JSON.parse(await readFile(output, 'utf8')).cards[0]
	assert.equal(independent.source.sha256, binding.sourceSha256)
	assert.deepEqual(independent.ocr.source, { url: binding.ocrSource, sha256: binding.ocrSha256, bytes: ocrImage.length, gameId: binding.gameId })
	assert.equal(independent.ocr.highSha256, binding.highSha256)
	assert.equal(independent.ocr.sha256, hash(await readFile(ocrFile)))
	await writeFile(path.join(sourceRoot, 'ocr-en', '001.jpg'), englishImage)
	await assert.rejects(exec(process.execPath, args), /OCR evidence is not bound/)
	await writeFile(path.join(sourceRoot, 'ocr-en', '001.jpg'), ocrImage)
	await writeFile(path.join(root, 'official.png'), Buffer.from('source changed after review'))
	await assert.rejects(exec(process.execPath, args), /HD source changed/)

})
