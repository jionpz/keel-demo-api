const lineBreak = /\r\n?|\n/g

export function formatBookmarksMarkdown(bookmarks) {
  if (bookmarks.length === 0) return '# Bookmarks\n\n_No bookmarks._\n'

  const lines = bookmarks.map(({ title, url, status, tags }) => {
    const checkbox = status === 'done' ? '[x]' : '[ ]'
    const escapedTitle = title.replace(/[\\[\]]/g, '\\$&').replace(lineBreak, ' ')
    const tagSuffix = tags?.length ? ` (tags: ${tags.join(', ').replace(lineBreak, ' ')})` : ''
    return `- ${checkbox} [${escapedTitle}](${url})${tagSuffix}`
  })

  return `# Bookmarks\n${lines.join('\n')}\n`
}
