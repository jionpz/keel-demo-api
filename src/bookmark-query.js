export function queryBookmarks(bookmarks, criteria = {}) {
  const { status, tag, q, limit } = criteria
  const tagKey = tag?.toLowerCase()
  const keyword = q?.trim().toLowerCase()

  const matches = bookmarks.filter((bookmark) => {
    if (status !== undefined && bookmark.status !== status) return false
    if (tagKey !== undefined && !bookmark.tags?.some((value) => value.toLowerCase() === tagKey))
      return false
    if (!keyword) return true
    return (
      bookmark.title?.toLowerCase().includes(keyword) ||
      bookmark.url?.toLowerCase().includes(keyword) ||
      bookmark.notes?.toLowerCase().includes(keyword)
    )
  })

  return Number.isInteger(limit) && limit > 0 ? matches.slice(0, limit) : matches
}
