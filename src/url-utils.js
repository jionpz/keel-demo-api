export function canonicalizeHttpUrl(rawUrl) {
  const url = new URL(rawUrl)
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new TypeError('url 必须是 http(s) URL')
  }

  url.hash = ''
  return url.href
}

export function extractHostname(rawUrl) {
  return new URL(rawUrl).hostname.toLowerCase()
}
