import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { validateImportItem } from '../src/import-item-validator.js'

const BOOKMARK_URL = 'https://example.com/bookmark'

describe('validateImportItem', () => {
  it('接受 HTTPS 条目并返回可创建书签的字段', () => {
    assert.deepEqual(validateImportItem({
      title: '  Keel  ',
      url: ' HTTPS://EXAMPLE.COM/bookmark ',
      tags: ['Workflow', ' AI ', 'ai'],
      status: 'unknown',
    }, 0), {
      ok: true,
      value: { title: 'Keel', url: BOOKMARK_URL, tags: ['ai', 'workflow'] },
    })
  })

  it('接受 HTTP 条目并为缺省 tags 返回空数组', () => {
    const url = 'http://example.com/bookmark'
    assert.deepEqual(validateImportItem({ title: 'Keel', url }, 1), {
      ok: true,
      value: { title: 'Keel', url, tags: [] },
    })
  })

  it('拒绝非对象条目并保留调用方索引', () => {
    assert.deepEqual(validateImportItem(null, 7), {
      ok: false,
      index: 7,
      reason: '导入条目必须是 JSON 对象',
    })
  })

  it('区分空标题、纯空白标题与非字符串标题', () => {
    for (const title of ['', ' \t\n ']) {
      assert.deepEqual(validateImportItem({ title, url: BOOKMARK_URL }, 3), {
        ok: false,
        index: 3,
        reason: 'title 至少 1 个字符',
      })
    }
    assert.deepEqual(validateImportItem({ title: 42, url: BOOKMARK_URL }, 4), {
      ok: false,
      index: 4,
      reason: 'title 必须是字符串',
    })
  })

  it('拒绝畸形 URL 和相对 URL', () => {
    for (const url of ['https://[invalid]', '/bookmark', '//example.com/bookmark']) {
      assert.deepEqual(validateImportItem({ title: 'Keel', url }, 5), {
        ok: false,
        index: 5,
        reason: 'url 必须是合法 URL',
      })
    }
  })

  it('拒绝解析器能自动补齐的畸形 HTTP(S) URL', () => {
    for (const url of ['https:example.com', 'http:///example.com']) {
      assert.deepEqual(validateImportItem({ title: 'Keel', url }, 6), {
        ok: false,
        index: 6,
        reason: 'url 必须是带主机的绝对 http(s) URL',
      })
    }
  })

  it('拒绝非 HTTP(S) URL 并说明协议要求', () => {
    assert.deepEqual(validateImportItem({ title: 'Keel', url: 'ftp://example.com' }, 12), {
      ok: false,
      index: 12,
      reason: 'url 必须是 http(s) URL',
    })
  })
})
