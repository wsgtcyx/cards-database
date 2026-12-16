import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { renderReviewedSet } from '../../../../scripts/import-reviewed-pocket-set.mjs'
import { runR2 } from './r2.mjs'

const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'))
const digest = bytes => createHash('sha256').update(bytes).digest('hex')

function checkId(id) {
	assert(typeof id === 'string' && /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/.test(id), 'Expected a single --set-id')
}

export function inspectSet(id, root, site, postSlug) {
	checkId(id)
	const directory = path.join(root, 'data/Pokémon TCG Pocket')
	const sets = fs.readdirSync(directory).filter(file => file.endsWith('.ts') &&
		fs.readFileSync(path.join(directory, file), 'utf8').match(/^\s*["']?id["']?\s*:\s*["']([^"']+)["']/m)?.[1] === id)
	assert(sets.length <= 1, `Duplicate set ${id}`)
	const review = path.join(root, 'meta/pocket-source-reviews', id)
	const source = path.join(review, `${id}.source-config.json`)
	const config = fs.existsSync(source) ? readJson(source) : null
	if (config) assert.equal(config.setId, id)
	const modules = sets.length
		? fs.readdirSync(path.join(directory, path.basename(sets[0], '.ts'))).filter(file => file.endsWith('.ts'))
		: []
	const ids = modules.map(file => `${id}-${path.basename(file, '.ts')}`).sort()
	const result = {
		setId: id, scope: site ? 'both' : 'api', set: sets[0] ?? null, modules: ids.length,
		expected: config?.total, slug: config?.slug, packs: config?.boosters?.map(pack => pack.slug),
		reviewAvailable: fs.existsSync(path.join(review, `${id}.final-audit.json`)),
	}
	if (site) {
		const locales = path.join(site, 'locales/card')
		result.site = {}
		for (const file of fs.readdirSync(locales).filter(name => /^[a-z]{2}(-[A-Z]{2})?\.json$/.test(name))) {
			const keys = Object.keys(readJson(path.join(locales, file))).filter(key => key.startsWith(`${id}-`)).sort()
			result.site[path.basename(file, '.json')] = { cards: keys.length, aligned: ids.length > 0 && JSON.stringify(ids) === JSON.stringify(keys) }
		}
		result.postSlug = postSlug ?? config?.slug ?? null
		if (result.postSlug !== null) {
			assert.match(result.postSlug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
			const post = path.join(site, 'locales/post', result.postSlug)
			result.post = fs.existsSync(post) ? fs.readdirSync(post).filter(file => file.endsWith('.mdx')) : []
		}
		result.filterSource = readJson(path.join(site, 'data/decks/card-filter-index.json')).source
	}
	const existing = sets.length || config || Object.values(result.site ?? {}).some(locale => locale.cards)
	return { ...result, next: existing ? 'reconcile-existing' : 'research', production: 'unverified' }
}

function reviewedEvidence(id, review) {
	const load = name => readJson(path.join(review, `${id}.${name}.json`))
	const sha256 = {}
	for (const file of fs.readdirSync(review).sort()) {
		if (!file.startsWith(`${id}.`) || !file.endsWith('.json') || file === `${id}.final-audit.json`) continue
		sha256[file] = fingerprint(path.join(review, file))
	}
	const config = load('source-config')
	const cards = load('reviewed-raw')
	const audit = load('audit')
	const api = load('api-audit')
	const images = load('image-evidence')
	const bindings = load('review-bindings')
	const objects = load('r2-objects')
	assert(audit.setId === id && audit.passed === true && audit.idsContinuous && audit.counts.cards === config.total
		&& !audit.unresolvedConflicts.length && !audit.missingFields.length, 'Incomplete source audit')
	for (const name of ['index', 'sources', 'review']) {
		assert(audit.inputHashes[name] && audit.inputHashes[name] === sha256[`${id}.${name}.json`], `Changed source ${name}`)
	}
	assert(api.set === id && api.mode === 'local' && api.localHttpVerified === true && api.passed === true &&
		api.configSha256 === sha256[`${id}.source-config.json`] && api.reviewedCardsSha256 === sha256[`${id}.reviewed-raw.json`],
		'Missing or stale local API verification')
	assert.match(api.sourceHead, /^[a-f0-9]{40}$/)
	for (const locale of config.ruleLocales) {
		const row = api.locales[locale]
		assert(row?.set === config.total && row.details === config.total && row.relations === config.total, `Incomplete API ${locale}`)
		assert.match(row.responsesSha256, /^[a-f0-9]{64}$/, `Missing response digest ${locale}`)
	}
	const gameIds = new Map()
	const identities = new Set()
	for (const row of bindings) {
		const cardId = row.id ?? row.cardId
		const key = row.locale === undefined ? cardId : `${cardId}/${row.locale}`
		assert(row.cardId === undefined || row.cardId === cardId, `Conflicting card ID for ${key}`)
		assert(!identities.has(key) && Object.hasOwn(cards, cardId) && /^(PK|TR)_\d{2}_\d{6}_\d{2}$/.test(row.gameId), `Invalid binding ${key}`)
		assert(!gameIds.has(cardId) || gameIds.get(cardId) === row.gameId, `Conflicting game ID for ${cardId}`)
		identities.add(key)
		gameIds.set(cardId, row.gameId)
	}
	const faces = new Set(Object.keys(cards).flatMap(card => config.ruleLocales.map(locale => `${card}/${locale}`)))
	assert.deepEqual(identities, bindings.some(row => row.locale !== undefined) ? faces : new Set(Object.keys(cards)))
	assert.equal(new Set(gameIds.values()).size, config.total, 'Duplicate game ID')
	const ocr = {}
	for (const row of images.cards) {
		assert(faces.delete(`${row.cardId}/${row.locale}`), `Unexpected face ${row.cardId}/${row.locale}`)
		assert(row.ocr?.artifact && row.ocr.sha256, `Missing OCR ${row.cardId}/${row.locale}`)
		ocr[row.ocr.artifact] = row.ocr.sha256
		if (row.ocr.source) assert.equal(row.ocr.source.gameId, gameIds.get(row.cardId), `Wrong OCR identity ${row.cardId}`)
	}
	assert(!faces.size && Object.keys(ocr).length === config.total * config.ruleLocales.length, 'Incomplete image evidence')
	return {
		schemaVersion: 2, set: id, scope: 'Reviewed data, local API and R2/CDN receipts',
		cards: config.total, unresolved: 0, r2: objects.length, ocrFiles: Object.keys(ocr).length, ocr, sha256, passed: true,
	}
}

export async function archive(id, root, write = false) {
	checkId(id)
	const review = path.join(root, 'meta/pocket-source-reviews', id)
	const file = path.join(review, `${id}.final-audit.json`)
	assert(!fs.existsSync(file), 'Audit already exists, use replay')
	const audit = reviewedEvidence(id, review)
	const result = await replay(id, root, audit)
	if (write) fs.writeFileSync(file, JSON.stringify(audit, null, 2) + '\n', { flag: 'wx' })
	return { ...result, written: write }
}

export async function replay(id, root, candidate) {
	checkId(id)
	const review = path.join(root, 'meta/pocket-source-reviews', id)
	const load = name => readJson(path.join(review, `${id}.${name}.json`))
	const audit = candidate ?? load('final-audit')
	assert([1, 2].includes(audit.schemaVersion), 'Unknown audit schema')
	if (!candidate && audit.schemaVersion === 2) assert.deepEqual(audit, reviewedEvidence(id, review), 'Archive inputs changed')
	assert(audit.set === id && audit.passed === true && audit.unresolved === 0, 'Expected a passing set audit')
	const verify = (hashes, pattern) => {
		for (const [relative, hash] of Object.entries(hashes)) {
			assert(pattern.test(relative), `Unexpected evidence path: ${relative}`)
			assert.equal(fingerprint(path.join(review, relative)), hash, `${relative} changed`)
		}
		return Object.keys(hashes).length
	}
	const hashes = audit.sha256
	for (const name of ['source-config', 'manifest', 'reviewed-raw', 'review-bindings', 'localization-audit', 'canonical', 'localizations', 'r2-objects', 'r2-preflight', 'r2-upload', 'r2-readback', 'r2-public']) {
		assert(Object.hasOwn(hashes, `${id}.${name}.json`), `Missing audit binding: ${name}`)
	}
	const artifacts = verify(hashes, /^[\w-][\w.-]*$/)
	const config = load('source-config')
	assert.equal(config.setId, id)
	assert.equal(config.total, audit.cards)
	const manifest = load('manifest')
	assert.equal(manifest.status, 'ready')
	assert.equal(manifest.set.id, id)
	assert.equal(manifest.set.total, config.total)
	assert.equal(manifest.set.file, config.setFile)
	assert.deepEqual(manifest.set.nonPackIds ?? [], config.nonPackIds ?? [])
	assert.deepEqual(manifest.set.boosters.map(pack => pack.id), config.boosters.map(pack => pack.slug))
	assert.deepEqual(manifest.imageBaseOverrides ?? {}, config.imageBaseOverrides ?? {}, 'Card image overrides disagree')
	const packOverrides = input => Object.fromEntries((input.imageEvidence?.boosters ?? [])
		.filter(pack => Object.keys(pack.assetUrls ?? {}).length).map(pack => [pack.slug, pack.assetUrls]))
	assert.deepEqual(packOverrides(manifest), packOverrides(config), 'Booster image overrides disagree')
	const ocr = verify(audit.ocr ?? (hashes[`${id}.ocr-hashes.json`] ? load('ocr-hashes') : {}), /^ocr\/[\w-]+\/[\w-]+\.json$/)
	assert.equal(ocr, audit.ocrFiles ?? 0)
	const modules = renderReviewedSet(config, load('reviewed-raw'), load('localization-audit'))
	const directory = path.join(root, 'data/Pokémon TCG Pocket')
	for (const [file, text] of Object.entries(modules)) {
		assert.equal(fingerprint(path.join(directory, file)), digest(text), `${file} differs from reviewed data`)
	}
	assert.equal(fs.readdirSync(path.join(directory, config.setFile)).filter(file => file.endsWith('.ts')).length, config.total)
	const { objects } = await runR2('replay', {
		manifest: path.join(review, `${id}.manifest.json`), objects: path.join(review, `${id}.r2-objects.json`),
		...(audit.schemaVersion === 2 && {
			audit: path.join(review, `${id}.localization-audit.json`),
			'reviewed-cards': path.join(review, `${id}.reviewed-raw.json`),
			'image-evidence': path.join(review, `${id}.image-evidence.json`),
		}),
	})
	assert.equal(objects, audit.r2)
	return { id, artifacts, ocr, modules: Object.keys(modules).length, objects, production: 'unverified' }
}

function dependencies(apiOnly) {
	const gates = { sources: [], cards: ['sources'], images: ['sources'], r2: ['cards', 'images'], apiLocal: ['cards', 'images'] }
	if (apiOnly) return { ...gates, review: ['apiLocal', 'r2'], apiLive: ['review'] }
	return {
		...gates, siteLocal: ['apiLocal'], review: ['siteLocal', 'r2'], apiLive: ['review'],
		binding: ['apiLive'], siteLive: ['binding'], indexnow: ['siteLive'],
	}
}

function fingerprint(file) {
	const stat = fs.lstatSync(file)
	assert(stat.isFile() && stat.size > 0, `Expected a nonempty evidence file: ${file}`)
	return digest(fs.readFileSync(file))
}

export function checkpoints({ id, run, apiOnly = false, stage, files = [] }) {
	checkId(id)
	assert(run, 'Use a release-specific --run directory outside the repositories')
	const gates = dependencies(apiOnly)
	const ledger = path.resolve(run, 'pocket-run.json')
	const state = fs.existsSync(ledger) ? readJson(ledger) : { schema: 1, id, apiOnly, records: {} }
	assert(state.schema === 1 && state.id === id && state.apiOnly === apiOnly, 'Run identity or scope changed')
	const status = {}
	const valid = new Map()
	if (stage) assert(Object.hasOwn(gates, stage), `Unknown stage ${stage}`)
	for (const [name, parents] of Object.entries(gates)) {
		const blocked = parents.filter(parent => !valid.has(parent))
		const upstream = parents.map(parent => valid.get(parent))
		if (name === stage) {
			assert(!blocked.length, `Recheck ${blocked.join(', ')} before ${stage}`)
			assert(files.length > 0, 'Attach evidence with --file')
			const evidence = Object.fromEntries(files.map(file => [path.resolve(file), fingerprint(file)]))
			assert(!Object.hasOwn(evidence, ledger), 'Run state is not release evidence')
			state.records[name] = { upstream, evidence }
		}
		const record = state.records[name]
		if (blocked.length) status[name] = { blocked }
		else if (!record) status[name] = 'pending'
		else if (JSON.stringify(record.upstream) !== JSON.stringify(upstream)) status[name] = 'upstream-changed'
		else {
			const entries = Object.entries(record.evidence)
			assert(entries.length, `Missing evidence for ${name}`)
			const changed = entries.filter(([file, hash]) => !fs.existsSync(file) || fingerprint(file) !== hash)
			if (changed.length) status[name] = { changed: changed.map(([file]) => file) }
			else {
				status[name] = 'unchanged'
				valid.set(name, digest(JSON.stringify(record)))
			}
		}
	}
	if (stage) {
		fs.mkdirSync(path.dirname(ledger), { recursive: true, mode: 0o700 })
		const temp = `${ledger}.${process.pid}.tmp`
		fs.writeFileSync(temp, JSON.stringify(state, null, 2) + '\n', { flag: 'wx', mode: 0o600 })
		fs.renameSync(temp, ledger)
	}
	return { id, status }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
	const { values, positionals } = parseArgs({
		allowPositionals: true,
		options: {
			'set-id': { type: 'string' }, site: { type: 'string' }, 'api-only': { type: 'boolean' }, 'post-slug': { type: 'string' },
			run: { type: 'string' }, stage: { type: 'string' }, file: { type: 'string', multiple: true }, write: { type: 'boolean' },
		},
	})
	const [command] = positionals
	assert(positionals.length === 1 && ['plan', 'archive', 'replay', 'status', 'record'].includes(command), 'Use plan, archive, replay, status or record')
	assert(!values.write || command === 'archive', 'Only archive takes --write')
	const id = values['set-id']
	const apiOnly = values['api-only'] ?? false
	assert(!(apiOnly && values.site), 'Choose --site or --api-only')
	assert(command === 'record' ? values.stage : !values.stage && !values.file, 'Only record takes --stage and --file')
	let result
	if (command === 'plan') result = inspectSet(id, process.cwd(), apiOnly ? null : values.site ?? '../tcgp', values['post-slug'])
	else if (command === 'archive') result = await archive(id, process.cwd(), values.write)
	else if (command === 'replay') result = await replay(id, process.cwd())
	else result = checkpoints({ id, run: values.run, apiOnly, stage: values.stage, files: values.file })
	console.log(JSON.stringify(result, null, 2))
}
