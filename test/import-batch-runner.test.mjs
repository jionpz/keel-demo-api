import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { validateImportBatch } from '../src/import-batch-runner.js'

describe('validateImportBatch', () => {
  it('为空批次返回空结果和零条目', () => {
    assert.deepEqual(validateImportBatch([]), { accepted: [], rejected: [], total: 0 })
  })

  it('保留有效条目的顺序和无效条目的原始索引与原因', () => {
    const url = 'https://example.com/bookmark'
    const otherUrl = 'http://example.com/other'

    assert.deepEqual(validateImportBatch([
      { title: '', url },
      { title: ' Keel ', url, tags: [' Workflow ', 'AI', 'ai'] },
      null,
      { title: 'Other', url: otherUrl },
      { title: 'Invalid tags', url, tags: 'ai' },
    ]), {
      accepted: [
        { title: 'Keel', url, tags: ['ai', 'workflow'] },
        { title: 'Other', url: otherUrl, tags: [] },
      ],
      rejected: [
        { index: 0, reason: 'title 至少 1 个字符' },
        { index: 2, reason: '导入条目必须是 JSON 对象' },
        { index: 4, reason: 'tags 必须是数组' },
      ],
      total: 5,
    })
  })

  it('按序列化 URL 去重并保留首个有效条目', () => {
    assert.deepEqual(validateImportBatch([
      { title: 'First', url: 'https://EXAMPLE.COM:443/bookmark' },
      { title: 'Different host case', url: 'https://example.com:443/bookmark' },
      { title: 'Default port omitted', url: 'https://EXAMPLE.COM/bookmark' },
      { title: 'Fragment', url: 'https://example.com/bookmark#section' },
    ]), {
      accepted: [
        { title: 'First', url: 'https://example.com/bookmark', tags: [] },
        { title: 'Fragment', url: 'https://example.com/bookmark#section', tags: [] },
      ],
      rejected: [
        { index: 1, reason: '重复 URL' },
        { index: 2, reason: '重复 URL' },
      ],
      total: 4,
    })
  })

  it('为每个批次单独去重', () => {
    const value = { title: 'Keel', url: 'https://example.com/bookmark', tags: [] }
    const expected = { accepted: [value], rejected: [], total: 1 }

    assert.deepEqual(validateImportBatch([value]), expected)
    assert.deepEqual(validateImportBatch([value]), expected)
  })
})
