import { validateImportItem } from './import-item-validator.js'

export function validateImportBatch(items) {
  const accepted = []
  const rejected = []
  const seenUrls = new Set()

  for (const [index, item] of items.entries()) {
    const result = validateImportItem(item, index)
    if (!result.ok) {
      rejected.push({ index: result.index, reason: result.reason })
      continue
    }

    const { value } = result
    if (seenUrls.has(value.url)) {
      rejected.push({ index, reason: '重复 URL' })
      continue
    }

    seenUrls.add(value.url)
    accepted.push(value)
  }

  return { accepted, rejected, total: items.length }
}
