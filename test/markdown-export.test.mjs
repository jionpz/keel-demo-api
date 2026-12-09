import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { formatBookmarksMarkdown } from '../src/markdown-export.js'

describe('formatBookmarksMarkdown', () => {
  it('为空列表返回固定文本', () => {
    assert.equal(formatBookmarksMarkdown([]), '# Bookmarks\n\n_No bookmarks._\n')
  })

  it('按输入顺序渲染状态、方括号标题与可选标签', () => {
    const bookmarks = [
      { title: '[Keel] guide', url: 'https://example.com/keel', status: 'done', tags: ['workflow', 'ai'] },
      { title: 'Node.js', url: 'https://example.com/node', status: 'reading', tags: [] },
      { title: 'Markdown', url: 'https://example.com/markdown', status: 'unread' },
    ]

    assert.equal(formatBookmarksMarkdown(bookmarks), [
      '# Bookmarks',
      '- [x] [\\[Keel\\] guide](https://example.com/keel) (tags: workflow, ai)',
      '- [ ] [Node.js](https://example.com/node)',
      '- [ ] [Markdown](https://example.com/markdown)',
      '',
    ].join('\n'))
  })

  it('含换行和反斜杠的内容仍占一行且方括号保持转义', () => {
    const bookmarks = [{
      title: 'Line\r\n\\[two]',
      url: 'https://example.com/lines',
      status: 'done',
      tags: ['first\nsecond'],
    }]

    assert.equal(
      formatBookmarksMarkdown(bookmarks),
      '# Bookmarks\n- [x] [Line \\\\\\[two\\]](https://example.com/lines) (tags: first second)\n',
    )
  })
})
