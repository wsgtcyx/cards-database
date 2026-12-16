import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { loadSharp } from '../../../../scripts/utils/load-sharp.mjs'

const script = fileURLToPath(new URL('./prepare-r2-assets.mjs', import.meta.url))
const digest = bytes => createHash('sha256').update(bytes).digest('hex')

test('prepare preserves native WebP, binds versions to high and each pack file, and still converts PNG', async context => {
	const sharp = await loadSharp(process.cwd(), path.resolve('../tcgp')).catch(error => {
		if (error.cause?.code !== 'MODULE_NOT_FOUND') throw error
	})
	if (!sharp) return context.skip('Requires sharp from tcgp or SHARP_ENTRY')
	const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pocket-prepare-'))
	context.after(() => fs.rmSync(root, { recursive: true, force: true }))
	async function source(file, background, width, format = 'webp') {
		const image = sharp({ create: { width, height: 64, channels: 3, background } })
		const bytes = await (format === 'png' ? image.png() : image.webp({ lossless: true })).toBuffer()
		const target = path.join(root, file)
		fs.mkdirSync(path.dirname(target), { recursive: true })
		fs.writeFileSync(target, bytes)
		return bytes
	}
	const card = await source('cards/ja-JP/PROMO-X/1.webp', 'blue', 300)
	await source('cards/en-US/PROMO-X/1.png', 'white', 120, 'png')
	const logo = await source('packs/ja-JP/packs-logos/X_1.webp', 'red', 40)
	const artwork = await source('packs/ja-JP/packs/X_1.webp', 'green', 60)
	const origin = 'https://game.pokemontcgpocket.app'
	const base = 'ja/tcgp/P-X'
	const cardBase = `${base}/001/${digest(card).slice(0, 16)}`
	const logoKey = `${base}/boosters/one/logo-${digest(logo).slice(0, 16)}.webp`
	const artworkKey = `${base}/boosters/one/artwork_front-${digest(artwork).slice(0, 16)}.webp`
	const manifest = {
		r2: { bucket: 'game', origin },
		set: { id: 'P-X', sourceId: 'PROMO-X', total: 1, boosters: [{ id: 'one', sku: 'X_1' }] },
		images: {
			cardLanguages: { 'ja-JP': 'ja', 'en-US': 'en' }, cardSourceFormats: { 'ja-JP': 'webp', 'en-US': 'png' },
			packLanguages: { 'ja-JP': 'ja' }, expectedObjects: { cards: 4, boosters: 2, total: 6 },
		},
		imageBaseOverrides: { 'P-X-001': { ja: `${origin}/${cardBase}` } },
		imageEvidence: { boosters: [{ slug: 'one', assetUrls: {
			logo: { ja: `${origin}/${logoKey}` }, artwork_front: { ja: `${origin}/${artworkKey}` },
		} }] },
	}
	function prepare(config, output) {
		const file = path.join(root, 'input.json')
		fs.writeFileSync(file, JSON.stringify(config))
		return spawnSync(process.execPath, [script, '--manifest', file, '--input', root, '--output', output], { encoding: 'utf8' })
	}
	const output = path.join(root, 'prepared')
	const result = prepare(manifest, output)
	assert.equal(result.status, 0, result.stderr)
	const read = key => fs.readFileSync(path.join(output, key))
	const objects = JSON.parse(read('manifest.json'))
	assert.deepEqual(JSON.parse(read('r2-manifest.json')), { objects })
	assert.equal(objects.length, 6)
	for (const object of objects) {
		const bytes = read(object.key)
		assert.equal(object.bytes, bytes.length)
		assert.equal(object.sha256, digest(bytes))
		assert.equal((await sharp(bytes).metadata()).format, 'webp')
	}
	assert.deepEqual(read(`${cardBase}/high.webp`), card)
	assert.deepEqual(read(logoKey), logo)
	assert.deepEqual(read(artworkKey), artwork)
	assert.equal((await sharp(read(`${cardBase}/low.webp`)).metadata()).width, 245)
	for (const size of ['high', 'low']) assert.equal((await sharp(read(`en/tcgp/P-X/001/${size}.webp`)).metadata()).width, 120)
	for (const [kind, bytes] of [['high', card], ['logo', logo], ['artwork_front', artwork]]) {
		const changed = JSON.parse(JSON.stringify(manifest).replace(digest(bytes).slice(0, 16), '0'.repeat(16)))
		const destination = path.join(root, kind)
		const failed = prepare(changed, destination)
		assert.notEqual(failed.status, 0)
		assert.match(failed.stderr, /does not match SHA-256/)
		for (const name of ['manifest.json', 'r2-manifest.json']) assert(!fs.existsSync(path.join(destination, name)))
	}
})
