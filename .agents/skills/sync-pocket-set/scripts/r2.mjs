#!/usr/bin/env node

import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { assertImageKeyHash, boosterImageKey, cardImageBase, validateImageOverrides } from '../../../../scripts/utils/pocket-image-paths.mjs'
import { connectR2, fingerprint, sha256 } from './r2-curl.mjs'
import { reviewBinding, reviewFields } from './r2-evidence.mjs'

const read = file => fs.readFileSync(file)
const json = file => JSON.parse(read(file))
const now = () => new Date().toISOString()
const digest = /^[0-9a-f]{64}$/
const entityTag = /^"[a-zA-Z0-9._+-]{1,128}"$/
const slug = /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/
const channels = { readback: 'S3 GetObject', public: 'public CDN' }
const reportPath = (run, id, mode) => path.join(run, `${id}.r2-${mode}.json`)

function save(file, value) {
	fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 })
	const temporary = `${file}.${process.pid}.tmp`
	fs.writeFileSync(temporary, `${JSON.stringify(value, null, 2)}\n`, { flag: 'wx', mode: 0o600 })
	try {
		fs.linkSync(temporary, file)
	} finally {
		fs.unlinkSync(temporary)
	}
}

export function expectedKeys(manifest) {
	const { set, images, r2 } = manifest
	assert(r2.bucket === 'game' && r2.origin === 'https://game.pokemontcgpocket.app', 'Unexpected R2 target')
	assert(typeof set.id === 'string' && slug.test(set.id) && Number.isSafeInteger(set.total) && set.total > 0, 'Invalid set')
	const keys = new Set()
	const cards = Object.values(images.cardLanguages)
	const packs = Object.values(images.packLanguages)
	assert(cards.length && Array.isArray(set.boosters), 'Missing card languages or boosters')
	validateImageOverrides(manifest)
	for (const locale of [...cards, ...packs]) assert(typeof locale === 'string' && /^[a-z]{2}(?:-[a-z]{2})?$/.test(locale), 'Invalid image locale')
	for (const locale of cards) {
		for (let number = 1; number <= set.total; number++) {
			const base = cardImageBase(manifest, `${set.id}-${String(number).padStart(3, '0')}`, locale)
			for (const size of ['high', 'low']) keys.add(`${base}/${size}.webp`)
		}
	}
	for (const booster of set.boosters) {
		assert(typeof booster.id === 'string' && slug.test(booster.id), 'Invalid booster ID')
		for (const locale of packs) {
			for (const asset of ['logo', 'artwork_front']) keys.add(boosterImageKey(manifest, booster.id, asset, locale))
		}
	}
	const counts = images.expectedObjects
	assert(counts.cards === cards.length * set.total * 2 && counts.boosters === packs.length * set.boosters.length * 2
		&& counts.total === counts.cards + counts.boosters && keys.size === counts.total, 'R2 object counts or duplicate keys')
	return keys
}

function checkObject(item) {
	assert(Number.isSafeInteger(item.bytes) && item.bytes >= 12 && typeof item.sha256 === 'string' && digest.test(item.sha256), `Invalid fingerprint: ${item.key}`)
	assertImageKeyHash(item.key, item.sha256)
}

function checkBody(item, body, channel) {
	assert(body.webp === true && body.bytes === item.bytes && body.sha256 === item.sha256, `${channel} ${item.key}: WebP, bytes or SHA-256 mismatch`)
}

function checkMetadata(item, row, channel) {
	const cache = row.cacheControl?.split(',').map(value => value.trim().toLowerCase()).sort().join(',')
	assert(row.contentType === 'image/webp' && cache === 'immutable,max-age=31536000,public', `${channel} ${item.key}: invalid metadata`)
}

function checkReceipt(item, row) {
	assert(row?.key === item.key && row.status === 200 && row.sha256 === item.sha256 && row.bytes === item.bytes
		&& entityTag.test(row.etag) && Number.isFinite(Date.parse(row.createdAt)), `${item.key}: missing or invalid PUT receipt`)
}

function verify(item, mode, response, receipt) {
	const channel = channels[mode]
	assert(response.status === 200, `${channel} ${item.key}: HTTP ${response.status}`)
	checkBody(item, response, channel)
	checkMetadata(item, response, channel)
	if (mode === 'readback' && receipt) assert(response.etag === receipt.etag, `${item.key}: R2 ETag changed`)
	const { status, bytes, sha256, contentType, cacheControl, etag, webp } = response
	return { key: item.key, channel, status, bytes, sha256, contentType, cacheControl, webp, etag: entityTag.test(etag) ? etag : undefined, checkedAt: now() }
}

function checkBinding(report, binding) {
	for (const [field, value] of Object.entries(binding)) assert(report[field] === value, `R2 binding mismatch: ${field}`)
}

function loadReport(file, mode, binding, objects) {
	const bytes = read(file)
	const report = JSON.parse(bytes)
	checkBinding(report, { ...binding, mode })
	assert(Array.isArray(report.results) && report.results.length === objects.length, `${mode}: wrong object count`)
	for (const [index, item] of objects.entries()) {
		const row = report.results[index]
		assert(row.key === item.key, `${mode}: expected ${item.key}`)
		if (mode === 'preflight') {
			assert(Number.isFinite(Date.parse(row.checkedAt)), `${item.key}: missing preflight time`)
			if (row.status === 200 && binding.schemaVersion === 2) checkReceipt(item, row.receipt)
			else assert(row.status === 404 && !row.receipt, `${item.key}: invalid collision preflight`)
		} else if (mode === 'upload') checkReceipt(item, row)
		else {
			assert(row.channel === channels[mode] && row.status === 200 && row.sha256 === item.sha256
				&& row.bytes === item.bytes && Number.isFinite(Date.parse(row.checkedAt)), `${mode}: invalid readback ${item.key}`)
			if (binding.schemaVersion === 2) checkBody(item, row, mode)
			checkMetadata(item, row, mode)
		}
	}
	return { ...report, hash: sha256(bytes) }
}

function loadUpload(file, binding, objects) {
	const upload = loadReport(file, 'upload', binding, objects)
	if (binding.schemaVersion === 2) {
		for (const field of reviewFields) {
			assert(typeof upload[field] === 'string' && digest.test(upload[field]), `Missing upload binding: ${field}`)
			binding[field] = upload[field]
		}
		binding.uploadHash = upload.hash
	}
	return upload.results
}

function replay(run, binding, objects, review) {
	const { setId, bucket, listHash, manifestHash } = binding
	const file = mode => reportPath(run, setId, mode)
	const preflight = json(file('preflight'))
	let scope = { ...binding, accountHash: binding.accountHash ?? preflight.accountHash }
	const historical = preflight.schemaVersion === undefined
	if (historical) assert(!binding.accountHash, 'Historical R2 archive has no account binding for reuse')
	const auditFile = path.join(run, `${setId}.final-audit.json`)
	if (historical || fs.existsSync(auditFile)) {
		const audit = json(auditFile)
		assert(audit.passed === true && audit.set === setId && audit.sha256[`${setId}.manifest.json`] === manifestHash
			&& audit.sha256[`${setId}.r2-objects.json`] === listHash, 'Unbound historical R2 inputs')
		for (const mode of ['preflight', 'upload', 'readback', 'public']) {
			assert(audit.sha256[path.basename(file(mode))] === sha256(read(file(mode))), `Historical ${mode} digest mismatch`)
		}
	}
	if (historical) scope = { bucket, listHash }
	else assert(typeof scope.accountHash === 'string' && digest.test(scope.accountHash), 'Missing account binding')
	const checked = loadReport(file('preflight'), 'preflight', scope, objects)
	if (scope.schemaVersion === 2) Object.assign(scope, review, { preflightHash: checked.hash })
	const receipts = loadUpload(file('upload'), scope, objects)
	const source = loadReport(file('readback'), 'readback', scope, objects).results
	loadReport(file('public'), 'public', scope, objects)
	for (const [index, item] of objects.entries()) assert(source[index].etag === receipts[index].etag, `${item.key}: R2 ETag changed`)
	return receipts
}

function previousReceipts(run, binding, objects) {
	const { setId, bucket, origin, accountHash } = binding
	const manifest = path.join(run, `${setId}.manifest.json`)
	const list = path.join(run, `${setId}.r2-objects.json`)
	const archived = fs.existsSync(manifest) || fs.existsSync(list)
		? loadBatch(manifest, list) : { binding, objects }
	checkBinding(archived.binding, { setId, bucket, origin })
	const receipts = replay(run, { ...archived.binding, accountHash }, archived.objects)
	const byKey = new Map(receipts.map(receipt => [receipt.key, receipt]))
	for (const item of objects) if (byKey.has(item.key)) checkReceipt(item, byKey.get(item.key))
	return byKey
}

async function mapObjects(objects, action) {
	const rows = []
	let cursor = 0
	let failure
	await Promise.all(Array.from({ length: 8 }, async () => {
		while (!failure && cursor < objects.length) {
			const index = cursor++
			try {
				rows[index] = await action(objects[index], index)
			} catch (error) {
				failure ??= error
			}
		}
	}))
	if (failure) throw failure
	return rows
}

function loadBatch(manifestFile, objectFile) {
	const manifestBytes = read(manifestFile)
	const objectBytes = read(objectFile)
	const manifest = JSON.parse(manifestBytes)
	assert(manifest.status === 'ready', 'Manifest is not ready')
	const expected = expectedKeys(manifest)
	const objects = JSON.parse(objectBytes)
	assert(Array.isArray(objects) && objects.length === expected.size, 'Incorrect object count')
	for (const item of objects) {
		assert(expected.delete(item.key), 'Unexpected or duplicate R2 key')
		checkObject(item)
	}
	const binding = {
		schemaVersion: 2, setId: manifest.set.id, bucket: manifest.r2.bucket, origin: manifest.r2.origin,
		manifestHash: sha256(manifestBytes), listHash: sha256(objectBytes),
	}
	return { manifest, binding, objects }
}

export async function runR2(mode, options, connect = connectR2) {
	assert(['preflight', 'upload', 'verify', 'replay'].includes(mode), 'Use preflight, upload, verify or replay')
	assert(mode === 'upload' ? options.write === true : !options.write, 'Only upload takes and requires --write')
	assert(options.manifest && options.objects, 'Expected --manifest and --objects')
	assert(['replay', 'preflight'].includes(mode) || options.run, 'Expected --run')
	const { manifest, binding, objects } = loadBatch(options.manifest, options.objects)
	const { id } = manifest.set
	const root = options.root ?? (mode === 'replay' ? undefined : path.dirname(options.objects))
	const local = key => path.resolve(root, key)
	if (root) {
		const base = fs.realpathSync(root)
		await mapObjects(objects, async item => {
			assert(fs.realpathSync(local(item.key)) === path.join(base, item.key), `${item.key}: unexpected symlink`)
			checkBody(item, await fingerprint(fs.createReadStream(local(item.key))), 'local')
		})
	}
	const summary = { mode, setId: id, objects: objects.length, bytes: objects.reduce((sum, item) => sum + item.bytes, 0), local: Boolean(root) }
	const review = mode === 'upload' || (mode !== 'preflight' && (options.audit || options['reviewed-cards'] || options['image-evidence']))
		? reviewBinding(options, manifest, objects) : undefined
	if (mode === 'replay') {
		replay(options.run ?? path.dirname(options.objects), binding, objects, review)
		return { ...summary, online: false }
	}
	const file = stage => reportPath(options.run, id, stage)
	const receiptFile = key => path.join(options.run, 'receipts', `${key}.json`)
	if (mode === 'preflight') assert(options.probe, 'Preflight requires --probe with a known object list')
	if (mode === 'upload') assert(!fs.existsSync(file('upload')), 'Upload ledger already exists, continue with verify')
	const preflight = mode === 'preflight' ? null : loadReport(file('preflight'), 'preflight', binding, objects)
	const probe = preflight ? preflight.probe : json(options.probe)[0]
	checkObject(probe)
	assert(/^[a-z]{2}(?:-[a-z]{2})?\/tcgp\/[a-zA-Z0-9-]+\/\d{3}\/(?:[a-f0-9]{16}\/)?(?:high|low)\.webp$/.test(probe.key), 'Invalid probe key')
	const { accountHash, request } = await connect(manifest.r2)
	assert(typeof accountHash === 'string' && digest.test(accountHash), 'Missing R2 account binding')
	binding.accountHash = accountHash
	const report = (stage, results, extra) => save(file(stage), { ...binding, mode: stage, ...extra, results })
	if (mode === 'preflight') {
		const previous = options.previous && previousReceipts(options.previous, binding, objects)
		const sample = verify(probe, 'readback', await request('GET', probe.key))
		const rows = await mapObjects(objects, async item => {
			const source = await request('GET', item.key)
			const row = { key: item.key, status: source.status, checkedAt: now() }
			if (source.status === 404) return row
			assert(source.status === 200, `${item.key}: preflight HTTP ${source.status}`)
			const receipt = previous?.get(item.key)
			checkReceipt(item, receipt)
			verify(item, 'readback', source, receipt)
			verify(item, 'public', await request('CDN', item.key))
			return { ...row, receipt }
		})
		if (options.run) report('preflight', rows, { probe: sample })
		return { ...summary, missing: rows.filter(row => row.status === 404).length, recorded: Boolean(options.run) }
	}
	checkBinding(preflight, { accountHash })
	Object.assign(binding, review, { preflightHash: preflight.hash })
	if (mode === 'upload') {
		verify(probe, 'readback', await request('GET', probe.key))
		const ready = await mapObjects(objects, async (item, index) => {
			let receipt = preflight.results[index].receipt
			if (fs.existsSync(receiptFile(item.key))) {
				const saved = json(receiptFile(item.key))
				checkBinding(saved, binding)
				receipt = saved.receipt
				checkReceipt(item, receipt)
			}
			const source = await request('GET', item.key)
			if (!receipt) {
				assert(source.status === 404, `${item.key}: expected absence, HTTP ${source.status}, missing receipt`)
				return null
			}
			verify(item, 'readback', source, receipt)
			verify(item, 'public', await request('CDN', item.key))
			return receipt
		})
		const rows = await mapObjects(objects, async (item, index) => {
			if (ready[index]) return ready[index]
			const file = local(item.key)
			const bytes = read(file)
			checkBody(item, await fingerprint([bytes]), 'upload')
			const md5 = createHash('md5').update(bytes).digest('base64')
			const { status, etag } = await request('PUT', item.key, { file, md5, sha256: item.sha256 })
			assert(status === 200, `${item.key}: create-only PUT HTTP ${status}`)
			const receipt = { key: item.key, bytes: item.bytes, sha256: item.sha256, status, etag, createdAt: now() }
			checkReceipt(item, receipt)
			save(receiptFile(item.key), { ...binding, receipt })
			return receipt
		})
		report('upload', rows)
		return { ...summary, created: ready.filter(row => !row).length }
	}
	const receipts = loadUpload(file('upload'), binding, objects)
	const results = await mapObjects(objects, async (item, index) => ({
		readback: verify(item, 'readback', await request('GET', item.key), receipts[index]),
		public: verify(item, 'public', await request('CDN', item.key)),
	}))
	const missing = []
	for (const stage of Object.keys(channels)) {
		const savedFile = fs.lstatSync(file(stage), { throwIfNoEntry: false })
		if (!savedFile) {
			missing.push(stage)
			continue
		}
		assert(savedFile.isFile(), `${stage}: expected a regular report file`)
		const saved = loadReport(file(stage), stage, binding, objects).results
		for (const [index, row] of saved.entries()) {
			assert(row.etag === results[index][stage].etag, `${stage} ${row.key}: ETag changed`)
		}
	}
	for (const stage of missing) report(stage, results.map(row => row[stage]))
	return { ...summary, readback: results.length, public: results.length }
}

export async function cli(mode = process.argv[2], args = process.argv.slice(3)) {
	const string = { type: 'string' }
	const { values } = parseArgs({ args, options: {
		manifest: string, objects: string, root: string, run: string, probe: string, previous: string,
		audit: string, 'reviewed-cards': string, 'image-evidence': string, write: { type: 'boolean' },
	} })
	console.log(JSON.stringify(await runR2(mode, values)))
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await cli()
