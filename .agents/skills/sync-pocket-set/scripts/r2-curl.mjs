import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'

export const cacheControl = 'public, max-age=31536000, immutable'
export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')

export async function fingerprint(stream) {
	const hash = createHash('sha256')
	let bytes = 0
	let header = Buffer.alloc(0)
	for await (const chunk of stream) {
		hash.update(chunk)
		bytes += chunk.length
		if (header.length < 12) header = Buffer.concat([header, chunk.subarray(0, 12 - header.length)])
	}
	const webp = header.toString('latin1', 0, 4) === 'RIFF' && header.toString('latin1', 8, 12) === 'WEBP'
	return { bytes, sha256: hash.digest('hex'), webp }
}

export async function connectR2({ bucket, origin }) {
	const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env
	assert(/^[0-9a-f]{32}$/.test(account), 'Missing or invalid CLOUDFLARE_ACCOUNT_ID')
	let { R2_ACCESS_KEY_ID: access, R2_SECRET_ACCESS_KEY: secret } = process.env
	if (!access && !secret && token) {
		const response = await fetch('https://api.cloudflare.com/client/v4/user/tokens/verify', {
			headers: { Authorization: `Bearer ${token}` }, redirect: 'error', signal: AbortSignal.timeout(15_000),
		}).catch(() => { throw new Error('Cloudflare token verification failed') })
		const identity = response.ok && await response.json().catch(() => null)
		assert(identity?.success && identity.result?.status === 'active', 'Cloudflare token is not active')
		access = identity.result.id
		secret = sha256(token)
	}
	assert(/^[a-f0-9]{32}$/.test(access) && /^[a-f0-9]{64}$/.test(secret), 'Missing or invalid R2 credentials')
	const endpoint = `https://${account}.r2.cloudflarestorage.com/${bucket}`
	return {
		accountHash: sha256(account),
		request: (method, key, upload) => requestObject(method, key, upload, endpoint, origin, `user = "${access}:${secret}"\n`),
	}
}

export async function requestObject(method, key, upload, endpoint, origin, auth, start = spawn) {
	const local = method !== 'CDN'
	const args = [
		'-q', '--silent', '--max-time', '60', '--connect-timeout', '10',
		'--write-out', '%{stderr}{"status":%{response_code},"headers":%{header_json}}',
	]
	if (local) args.push('--config', '-', '--aws-sigv4', 'aws:amz:auto:s3')
	if (method === 'PUT') args.push(
		'--upload-file', upload.file, '--header', 'If-None-Match: *', '--header', 'Content-Type: image/webp',
		'--header', `Cache-Control: ${cacheControl}`, '--header', `x-amz-content-sha256: ${upload.sha256}`,
		'--header', `Content-MD5: ${upload.md5}`, '--header', 'Expect:',
	)
	args.push(`${local ? endpoint : origin}/${key}`)
	const child = start('curl', args, { env: { PATH: process.env.PATH } })
	let metadata = ''
	child.stderr.setEncoding('utf8').on('data', chunk => { metadata += chunk })
	const completed = new Promise((resolve, reject) => {
		child.once('error', reject)
		child.stdin.once('error', reject)
		child.once('close', code => code === 0 ? resolve() : reject(new Error(`curl exit ${code}`)))
	})
	child.stdin.end(local ? auth : '')
	const [body] = await Promise.all([fingerprint(child.stdout), completed]).catch(() => {
		throw new Error(`${method} ${key}: transport error, result unknown`)
	})
	let result
	try {
		result = JSON.parse(metadata)
	} catch {
		throw new Error(`${method} ${key}: missing curl response metadata`)
	}
	const { status, headers } = result
	return {
		status, ...body, contentType: headers['content-type']?.join(','), cacheControl: headers['cache-control']?.join(','),
		etag: headers.etag?.join(','),
	}
}
