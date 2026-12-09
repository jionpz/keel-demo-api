import { normalizeCreate, ValidationError } from './bookmarks.js'

export function validateImportItem(raw, index) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, index, reason: '导入条目必须是 JSON 对象' }
  }

  try {
    const rawUrl = raw.url
    const { title, url, tags } = normalizeCreate({ title: raw.title, url: rawUrl, tags: raw.tags })
    // URL 解析器会补齐 https:example.com 这类缺少分隔符的地址。
    if (!/^https?:\/\/[^/\\?#\s]/i.test(rawUrl.trim())) {
      throw new ValidationError('url', 'url 必须是带主机的绝对 http(s) URL')
    }
    return { ok: true, value: { title, url, tags } }
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error
    return { ok: false, index, reason: error.message }
  }
}
