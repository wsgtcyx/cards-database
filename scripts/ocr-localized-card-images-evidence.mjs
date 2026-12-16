const hasText = value => typeof value === 'string' && value.trim().length > 0
const hasLines = items => Array.isArray(items) && items.some(item => hasText(item?.text))

export function hasFullImageText(pages) {
	if (!Array.isArray(pages)) return false
	const tagged = pages.some(page => page?.pass !== undefined || page?.crop != null)
	return pages.some(page => {
		if (!page || page.crop != null || (tagged && page.pass !== 'native')) return false
		if (hasLines(page.lines) || hasLines(page.blocks)) return true
		if (page.candidate && typeof page.candidate === 'object' && !Array.isArray(page.candidate) &&
			Object.values(page.candidate).some(hasText)) return true
		const texts = page.prunedResult?.rec_texts ?? page.texts
		const blocks = page.prunedResult?.parsing_res_list
		return (Array.isArray(texts) && texts.some(hasText)) || (Array.isArray(blocks) && blocks.some(block => hasText(block?.block_content)))
	})
}
