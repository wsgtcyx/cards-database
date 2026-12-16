import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { runVisualReview } from './ocr-localized-card-images-visual.mjs'
import { loadSharp } from './utils/load-sharp.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aD1sAAAAASUVORK5CYII=', 'base64')
function run(records) {
 const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'pocket-ocr-test-'))
 const input = path.join(directory, 'downloads.json')
 fs.writeFileSync(input, JSON.stringify({ records }))
 const result = spawnSync(process.execPath, ['scripts/ocr-localized-card-images.mjs', '--downloads', input, '--output-dir', path.join(directory, 'output'), '--work-dir', path.join(directory, 'work'), '--locales', 'ja', '--skip-tesseract'], { cwd: root, encoding: 'utf8', timeout: 30000 })
 return { directory, result }
}
const record = id => ({ id, locale: 'ja', sourceUrl: `data:image/png;base64,${png.toString('base64')}`, sha256: createHash('sha256').update(png).digest('hex') })

test('rejects duplicate and unsafe image identities before downloading', () => {
 for (const records of [[record('A1-001'), record('A1-001')], [record('../001')]]) {
  const { directory, result } = run(records)
  try {
   assert.notEqual(result.status, 0)
   assert.match(result.stderr, /duplicate card|invalid card ID/)
   assert.equal(fs.existsSync(path.join(directory, 'work')), false)
  } finally { fs.rmSync(directory, { recursive: true, force: true }) }
 }
})

test('OCR input files keep equal collector numbers from different sets separate', { skip: process.platform !== 'darwin' }, () => {
 const { directory, result } = run([record('A1-001'), record('C1-001'), record('P-B-001')])
 try {
  assert.ok([0, 2].includes(result.status), result.stderr)
  const summary = JSON.parse(result.stdout)
  assert.equal(summary.records, 3)
  assert.equal(summary.passed, false)
  assert.equal(summary.engineFailures.length, 3)
  assert.equal(summary.passed, summary.engineFailures.length === 0)
  assert.equal(result.status, summary.passed ? 0 : 2)
  for (const id of ['A1-001', 'C1-001', 'P-B-001']) {
   assert.deepEqual(fs.readFileSync(path.join(directory, 'work/ja', `${id}.png`)), png)
  }
  const results = JSON.parse(fs.readFileSync(path.join(directory, 'output/apple-vision-ja.json')))
  assert.deepEqual(results.map(row => row.id), ['A1-001', 'C1-001', 'P-B-001'])
 } finally { fs.rmSync(directory, { recursive: true, force: true }) }
})

function fixture(context) {
 const run = fs.mkdtempSync(path.join(os.tmpdir(), 'pocket-visual-test-'))
 context.after(() => fs.rmSync(run, { recursive: true, force: true }))
 const imageFile = path.join(run, 'input.png')
 fs.writeFileSync(imageFile, png)
 const imageSha256 = record('A1-001').sha256
 const job = number => ({ id: `A1-00${number}`, locale: 'ko', imageFile, imageSha256, sourceImageSha256: imageSha256, fields: ['name'] })
 const budget = { limitMicros: 20, model: 'mock', maxInputTokens: 5, maxOutputTokens: 5, inputNanoUsd: 1000, outputNanoUsd: 1000, concurrency: 3, retries: 1 }
 return { run, job, options: { setId: 'A1', run, budget, execute: true } }
}

function response(input = 5, output = 5) {
 return { model: 'mock', status: 'completed', usage: { input_tokens: input, output_tokens: output },
  output: [{ type: 'message', content: [{ type: 'output_text', text: '{"name":"이상해씨"}' }] }] }
}

const ledgerPath = run => path.join(run, 'ocr-budget.jsonl')
const ledgerRows = run => fs.readFileSync(ledgerPath(run), 'utf8').trimEnd().split('\n').map(line => JSON.parse(line))
const writeRows = (run, rows) => fs.writeFileSync(ledgerPath(run), rows.map(row => JSON.stringify(row)).join('\n') + '\n')

test('credential controls are rejected before reservation and request errors never expose authorization headers', context => {
 for (const token of ['offline-canary\nbad', 'offline-canary\tbad', 'offline-canary\u007f', 'offline-canary']) {
  const { options, job, run } = fixture(context)
  const program = `
   import { runVisualReview } from './scripts/ocr-localized-card-images-visual.mjs'
   globalThis.fetch = async (url, request) => {
    console.log('mock request')
    throw new Error(request.headers.Authorization, { cause: new Error(request.headers.Authorization) })
   }
   await runVisualReview(${JSON.stringify({ ...options, jobs: [job(1)] })})
  `
  const result = spawnSync(process.execPath, ['--input-type=module', '--eval', program], {
   cwd: root, encoding: 'utf8', env: { OPENAI_API_KEY: token },
  })
  assert.notEqual(result.status, 0)
  assert.doesNotMatch(result.stdout + result.stderr, /offline-canary|Bearer /)
  if (token === 'offline-canary') {
   assert.match(result.stderr, /OCR transport/)
   assert.match(result.stdout, /mock request/)
   assert.doesNotMatch(fs.readFileSync(ledgerPath(run), 'utf8'), /offline-canary|Bearer /)
  } else {
   assert.match(result.stderr, /credentials/)
   assert.equal(result.stdout, '')
   assert.equal(fs.existsSync(ledgerPath(run)), false)
  }
 }
})

test('ledger replay rejects repricing, forged settlements and cached pages from another request before billing', async context => {
 const { options, job, run } = fixture(context)
 const crop = { left: 0, top: 0, width: 8, height: 5 }
 const jobs = [{ ...job(1), crop }]
 let calls = 0
 const send = async endpoint => {
  calls++
  return endpoint ? { input_tokens: 5 } : response()
 }
 await runVisualReview({ ...options, jobs, send })
 const resume = (budget = options.budget) => runVisualReview({ ...options, jobs: [{ ...job(1), crop }, job(2)], send, budget })
 for (const change of [{ model: 'changed' }, { inputNanoUsd: 1500, outputNanoUsd: 500 }, { limitMicros: 21 }, { retries: 2 }]) {
  await assert.rejects(resume({ ...options.budget, ...change }), /budget|ledger/i)
 }
 const [reserve, result] = ledgerRows(run)
 const page = result.page
 const rehash = ({ checksum, ...event }) => ({
  ...event, checksum: createHash('sha256').update(JSON.stringify([reserve.checksum, event])).digest('hex'),
 })
 for (const rows of [
  [{ ...reserve, micros: 1 }, result],
  [reserve, rehash({ ...result, micros: 1 })],
  [reserve, rehash({ ...result, input: 1 })],
  [reserve, rehash({ ...result, output: 6 })],
  [reserve, { ...result, input: 1, micros: 6 }],
  ...[{ model: 'other' }, { imageSha256: '0'.repeat(64) }, { pass: 'native' }, { crop: { ...crop, top: 4 } }]
   .map(change => [reserve, rehash({ ...result, page: { ...page, ...change } })]),
 ]) {
  writeRows(run, rows)
  await assert.rejects(resume(), /OCR/)
 }
 assert.equal(calls, 2)
})

test('only recorded 429 and 5xx failures can be retried on resume, pending reservations require reconciliation', async context => {
 for (const status of [401, 400, 600, undefined, 429, 503]) {
  const { options, job, run } = fixture(context)
  let calls = 0
  const send = async endpoint => {
   if (endpoint) return { input_tokens: 3 }
   if (!calls++) throw Object.assign(new Error('private transport detail'), { status })
   return response(3, 1)
  }
  const review = () => runVisualReview({ ...options, jobs: [job(1)], send })
  if (status === 429 || status === 503) {
   assert.equal((await review()).chargedMicros, 14)
   writeRows(run, ledgerRows(run).slice(0, 2))
   assert.equal((await review()).chargedMicros, 14)
   assert.equal(calls, 3)
  } else {
   await assert.rejects(review(), /OCR/)
   await assert.rejects(review(), /retry|reconcil/i)
   assert.equal(calls, 1)
  }
  const [reserve, failure] = ledgerRows(run)
  assert.equal(failure.type, 'failure')
  assert.doesNotMatch(JSON.stringify(failure), /private transport detail/)
  writeRows(run, [reserve])
  const before = calls
  await assert.rejects(review(), /reconcil/i)
  await assert.rejects(runVisualReview({ ...options, jobs: [job(2)], send }), /reconcil/i)
  assert.equal(calls, before)
 }
})

test('a 401 stops a concurrent worker between counting tokens and generating', async context => {
 const { options, job, run } = fixture(context)
 let counts = 0
 let generations = 0
 const send = async endpoint => {
  if (endpoint) {
   if (++counts === 2) await new Promise(resolve => setImmediate(resolve))
   return { input_tokens: 3 }
  }
  generations++
  throw Object.assign(new Error('private'), { status: 401 })
 }
 await assert.rejects(runVisualReview({ ...options, jobs: [job(1), job(2)], send }), /401/)
 assert.equal(counts, 2)
 assert.equal(generations, 1)
 assert.deepEqual(ledgerRows(run).filter(row => row.type === 'failure').map(row => row.reason), ['http', 'cancelled'])
})

test('visual OCR reserves before concurrent calls, keeps failed reservations and reuses only verified results on resume', async context => {
 const { options, job, run } = fixture(context)
 let calls = 0
 const send = async endpoint => {
  if (endpoint) return { input_tokens: 5 }
  const index = calls++
  await new Promise(resolve => setImmediate(resolve))
  if (!index) throw Object.assign(new Error('test'), { status: 429 })
  return response()
 }
 const jobs = [job(1), job(2), job(3)]
 const plan = await runVisualReview({ ...options, jobs, send, execute: false })
 assert.equal(plan.pending, 3)
 assert.equal(calls, 0)
 await assert.rejects(runVisualReview({ ...options, jobs, send }), /budget exceeded/)
 assert.equal(calls, 2)
 assert.deepEqual(ledgerRows(run).map(row => row.type), ['reserve', 'reserve', 'failure', 'result'])
 assert.equal((await runVisualReview({ ...options, jobs: [job(2)], send })).cached, 1)
 await assert.rejects(runVisualReview({ ...options, jobs: [job(3)], send }), /budget exceeded/)
 assert.equal(calls, 2)
 fs.writeFileSync(path.join(run, 'ocr-budget.jsonl.lock'), '')
 await assert.rejects(runVisualReview({ ...options, jobs, send }), /EEXIST/)
 assert.equal(calls, 2)
})

test('retry is separately charged, no charge for cache hits, changed crops require a fresh reservation', async context => {
 const { options, job } = fixture(context)
 let calls = 0
 const send = async (endpoint, body) => {
  if (endpoint) return { input_tokens: 3 }
  assert.equal(body.max_output_tokens, 5)
  assert.equal(body.store, false)
  if (!calls++) throw Object.assign(new Error('test'), { status: 503 })
  return response(3, 1)
 }
 const crop = { left: 0, top: 1, width: 8, height: 5 }
 const jobs = [{ ...job(1), crop }]
 assert.equal((await runVisualReview({ ...options, jobs, send })).chargedMicros, 14)
 assert.equal(jobs[0].page.pass, 'second')
 assert.equal(jobs[0].page.candidate.name, '이상해씨')
 assert.equal((await runVisualReview({ ...options, jobs: [{ ...job(1), crop }], send })).cached, 1)
 for (const changed of [job(1), { ...job(1), crop, sourceImageSha256: '0'.repeat(64) }, { ...job(1), crop, fields: ['effect'] }]) {
  await assert.rejects(runVisualReview({ ...options, jobs: [changed], send }), /budget exceeded/)
 }
 assert.equal(calls, 2)
})

test('invalid limits, oversized inputs and incomplete responses cannot produce paid OCR evidence', async context => {
 const { options, job } = fixture(context)
 const jobs = [job(1)]
 const send = async endpoint => endpoint ? { input_tokens: 6 } : assert.fail('oversized input was sent')
 await assert.rejects(runVisualReview({ ...options, jobs, send, budget: { ...options.budget, inputNanoUsd: 0 } }), /Invalid OCR budget/)
 await assert.rejects(runVisualReview({ ...options, jobs, send }), /input exceeds/)
 await assert.rejects(runVisualReview({ ...options, jobs: [job(2)], send: async endpoint => endpoint ? { input_tokens: 3 } : { status: 'incomplete' } }), /Incomplete/)
 assert.equal(jobs[0].page, undefined)
 const report = await runVisualReview({ ...options, jobs, send, execute: false })
 assert.equal(report.chargedMicros, 20)
 assert.equal(report.cached, 0)
})

test('offline comparison covers every printing, pins original bytes and prepares only selected unresolved crops', async context => {
 const { run, job, options } = fixture(context)
 const write = (file, data) => fs.writeFileSync(path.join(run, file), JSON.stringify(data))
 const read = file => JSON.parse(fs.readFileSync(path.join(run, file)))
 const cards = [job(1), job(2)]
 fs.mkdirSync(path.join(run, 'ko'))
 for (const { id } of cards) fs.writeFileSync(path.join(run, 'ko', `${id}.png`), png)
 write('config.json', { setId: 'A1', total: 2, ruleLocales: ['ko'] })
 write('canonical.json', { setId: 'A1', cards: cards.map(({ id }) => ({ id, illustrator: 'Artist', attacks: [{ name: 'Hit', damage: '20+' }] })) })
 write('localizations.json', { setId: 'A1', cards: Object.fromEntries(cards.map(({ id }) => [id, { locales: { ko: { name: '이상해씨' } } }])) })
 write('downloads.json', { records: cards.map(({ id, locale, sourceImageSha256 }) => ({ id, locale, path: 'input.png', sha256: sourceImageSha256 })) })
 const prepared = spawnSync(process.execPath, [path.join(root, 'scripts/ocr-localized-card-images.mjs'), '--source-root', '.', '--downloads', 'downloads.json', '--output-dir', '.', '--work-dir', '.', '--locales', 'ko', '--prepare-only'], { cwd: run, encoding: 'utf8' })
 assert.equal(prepared.status, 0, prepared.stderr)
 assert.deepEqual(JSON.parse(prepared.stdout), { prepared: 2, engines: [] })
 write('apple-vision-ko.json', cards.map(({ id, sourceImageSha256 }) => ({ id, locale: 'ko', sourceSha256: sourceImageSha256, lines: [{ text: '이상해씨' }, { text: 'Artist' }, { text: '120+' }] })))
 const compare = (...extra) => spawnSync(process.execPath, [path.join(root, 'scripts/ocr-localized-card-images-review.mjs'),
  '--config', 'config.json', '--canonical', 'canonical.json', '--localizations', 'localizations.json', '--input-dir', '.', '--work-dir', '.', '--run', '.', ...extra], { cwd: run, encoding: 'utf8' })
 const lock = `${ledgerPath(run)}.lock`
 fs.writeFileSync(lock, 'owned')
 assert.match(compare().stderr, /EEXIST/)
 assert.equal(fs.existsSync(path.join(run, 'ocr-review')), false)
 assert.equal(fs.readFileSync(lock, 'utf8'), 'owned')
 fs.unlinkSync(lock)
 assert.equal(compare().status, 2)
 assert.equal(read('ocr-review/gaps.json')[0].fields.length, 4)
 write('input-manifest.json', { records: read('input-manifest.json').records })
 const first = compare()
 assert.equal(first.status, 0, first.stderr)
 const gaps = read('ocr-review/gaps.json')
 assert.deepEqual(gaps.map(row => row.fields), cards.map(() => ['attacks[0].name', 'attacks[0].damage']))
 assert.equal(read('ocr-review/input/ko/002.json').sourceImageSha256, cards[1].imageSha256)
 const persisted = spawnSync(process.execPath, [path.join(root, '.agents/skills/merge-pocket-card-sources/scripts/persist-ocr-directory.mjs'),
  '--input', 'ocr-review/input/ko', '--source-images', 'ko', '--set-id', 'A1', '--locale', 'ko', '--chosen', 'localizations.json', '--output', 'archive/ko'], { cwd: run, encoding: 'utf8' })
 assert.equal(persisted.status, 0, persisted.stderr)
 assert.equal(read('archive/ko/002.json').chosen.name, '이상해씨')
 fs.writeFileSync(path.join(run, 'ko/A1-002.png'), 'changed')
 assert.match(compare().stderr, /stale full-image OCR/)
 fs.writeFileSync(path.join(run, 'ko/A1-002.png'), png)
 const sharp = await loadSharp(root, path.resolve(root, '../tcgp')).catch(() => null)
 if (!sharp) return context.diagnostic('sharp unavailable, skipped optional preview generation')
 const image = await sharp({ create: { width: 8, height: 8, channels: 3, background: 'red' } }).png().toBuffer()
 fs.writeFileSync(path.join(run, 'ko/A1-001.png'), image)
 const rows = read('apple-vision-ko.json')
 rows[0].sourceSha256 = createHash('sha256').update(image).digest('hex')
 write('apple-vision-ko.json', rows)
 write('input-manifest.json', { records: rows })
 const crop = { left: 0, top: 2, width: 8, height: 5 }
 const entry = { ...gaps[0], sourceImageSha256: rows[0].sourceSha256, crop }
 write('jobs.json', [entry])
 write('budget.json', options.budget)
 fs.writeFileSync(lock, 'owned')
 write('ocr-review/gaps.json', ['owned'])
 assert.match(compare('--jobs', 'jobs.json', '--budget', 'budget.json').stderr, /EEXIST/)
 assert.deepEqual(read('ocr-review/gaps.json'), ['owned'])
 assert.equal(fs.readdirSync(path.join(run, 'ocr-review')).some(name => name.endsWith('.png')), false)
 assert.equal(fs.readFileSync(lock, 'utf8'), 'owned')
 fs.unlinkSync(lock)
 assert.equal(compare('--jobs', 'jobs.json', '--budget', 'budget.json').status, 0)
 const preview = compare('--jobs', 'jobs.json')
 assert.equal(preview.status, 0, preview.stderr)
 const file = fs.readdirSync(path.join(run, 'ocr-review')).find(name => name.endsWith('.png'))
 const metadata = await sharp(path.join(run, 'ocr-review', file)).metadata()
 assert.deepEqual([metadata.width, metadata.height], [24, 15])
 write('jobs.json', [entry, entry])
 assert.match(compare('--jobs', 'jobs.json').stderr, /duplicate review field/)
 write('jobs.json', [{ ...entry, fields: ['name'] }])
 assert.match(compare('--jobs', 'jobs.json').stderr, /matched or duplicate/)
 write('jobs.json', [{ ...entry, fields: ['name'], reason: 'low-confidence' }])
 assert.equal(compare('--jobs', 'jobs.json').status, 0)
})
