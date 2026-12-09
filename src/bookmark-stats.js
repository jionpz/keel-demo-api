export function summarizeBookmarks(bookmarks) {
  const total = bookmarks.length
  let unread = 0
  let reading = 0
  let done = 0
  let latestUpdatedAt = null
  let latestTimestamp = -Infinity

  for (const { status, updatedAt } of bookmarks) {
    if (status === 'unread') unread += 1
    else if (status === 'reading') reading += 1
    else if (status === 'done') done += 1

    const timestamp = Date.parse(updatedAt)
    if (timestamp > latestTimestamp) {
      latestTimestamp = timestamp
      latestUpdatedAt = updatedAt
    }
  }

  return {
    total,
    unread,
    reading,
    done,
    completionRatio: total === 0 ? 0 : Number((done / total).toFixed(4)),
    latestUpdatedAt,
  }
}
