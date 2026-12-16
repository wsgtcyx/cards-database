import assert from 'node:assert/strict'

export function nonPackCardIds(ids, cardIds) {
	if (ids === undefined) return undefined
	assert(Array.isArray(ids) && new Set(ids).size === ids.length
		&& ids.every(id => cardIds.has(id)), 'Invalid nonPackIds: expected unique card IDs from this set')
	return new Set(ids)
}
