import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { queryBookmarks } from '../src/bookmark-query.js'

const planning = {
  title: 'Planning',
  url: 'https://example.com/planning',
  status: 'reading',
  tags: ['workflow'],
}
const guide = {
  title: 'Keel Guide',
  url: 'https://example.com/guide',
  status: 'reading',
  tags: ['workflow'],
}
const reference = {
  title: 'Reference',
  url: 'https://example.com/KEEL/reference',
  status: 'reading',
  tags: ['Workflow'],
}
const tips = {
  title: 'Tips',
  url: 'https://example.com/tips',
  status: 'done',
  tags: ['workflow'],
  notes: 'Using KeEl locally',
}
const release = {
  title: 'Keel Release',
  url: 'https://example.com/release',
  status: 'reading',
  tags: ['workflows'],
}
const bookmarks = Object.freeze([planning, guide, reference, tips, release])

describe('queryBookmarks', () => {
  it('取状态、完整标签和关键词的交集，标签匹配忽略大小写', () => {
    assert.deepEqual(queryBookmarks(bookmarks, { status: 'reading', tag: 'WORKFLOW', q: 'keel' }), [
      guide,
      reference,
    ])
  })

  it('按子串匹配标题、URL 或备注，忽略大小写和关键词首尾空白', () => {
    assert.deepEqual(queryBookmarks(bookmarks, { q: '  eEl  ' }), [guide, reference, tips, release])
    assert.deepEqual(queryBookmarks(bookmarks, { q: ' \t\n ' }), bookmarks)
  })

  it('过滤后按输入顺序用正整数 limit 截断', () => {
    assert.deepEqual(queryBookmarks(bookmarks, { q: 'keel', limit: 2 }), [guide, reference])
    for (const limit of [0, -1, 1.5, '1']) {
      assert.deepEqual(queryBookmarks(bookmarks, { limit }), bookmarks)
    }
  })

  it('省略条件时返回保留书签引用的独立数组', () => {
    const result = queryBookmarks(bookmarks)
    assert.deepEqual(result, bookmarks)
    assert.equal(result[0], planning)
    assert.equal(result.pop(), release)
    assert.equal(bookmarks.at(-1), release)
  })
})
