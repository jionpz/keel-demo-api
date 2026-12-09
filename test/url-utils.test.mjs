import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { canonicalizeHttpUrl, extractHostname } from '../src/url-utils.js'

describe('canonicalizeHttpUrl', () => {
  it('将主机名转为小写并剥离各协议的默认端口', () => {
    assert.equal(canonicalizeHttpUrl('HTTP://EXAMPLE.COM:80/Read'), 'http://example.com/Read')
    assert.equal(canonicalizeHttpUrl('https://EXAMPLE.COM:443/Read'), 'https://example.com/Read')
  })

  it('保留当前协议的非默认端口', () => {
    assert.equal(canonicalizeHttpUrl('http://example.com:443/'), 'http://example.com:443/')
    assert.equal(canonicalizeHttpUrl('https://example.com:80/'), 'https://example.com:80/')
  })

  it('移除 fragment 并保留路径和查询参数', () => {
    assert.equal(
      canonicalizeHttpUrl('https://example.com/Read?q=%23Value#section'),
      'https://example.com/Read?q=%23Value',
    )
    assert.equal(canonicalizeHttpUrl('https://example.com/#'), 'https://example.com/')
  })

  it('对非 HTTP(S) 协议抛出 TypeError', () => {
    assert.throws(() => canonicalizeHttpUrl('ftp://example.com/'), TypeError)
    assert.throws(() => canonicalizeHttpUrl('mailto:reader@example.com'), TypeError)
  })

  it('对无效 URL 抛出 TypeError', () => {
    assert.throws(() => canonicalizeHttpUrl('/relative/path'), TypeError)
  })
})

describe('extractHostname', () => {
  it('返回小写主机名并排除端口和路径', () => {
    assert.equal(extractHostname('https://EXAMPLE.COM:8443/Read?q=Value#section'), 'example.com')
  })
})
