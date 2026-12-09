import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { TAG_PRESETS, applyTagPreset } from '../src/tag-presets.js'

describe('TAG_PRESETS', () => {
  it('包含指定的工程和阅读标签，并冻结目录与标签数组', () => {
    assert.deepEqual(TAG_PRESETS.engineering, ['architecture', 'backend', 'testing'])
    assert.deepEqual(TAG_PRESETS.reading, ['article', 'deep-dive'])
    assert.ok(Object.isFrozen(TAG_PRESETS))
    assert.ok(Object.isFrozen(TAG_PRESETS.engineering))
    assert.ok(Object.isFrozen(TAG_PRESETS.reading))
  })
})

describe('applyTagPreset', () => {
  it('按小写合并去重并排序，保留原有标签数组', () => {
    const existingTags = Object.freeze(['Testing', 'ZEBRA', 'BACKEND', 'zebra'])

    assert.deepEqual(applyTagPreset(existingTags, 'engineering'), [
      'architecture', 'backend', 'testing', 'zebra',
    ])
  })

  it('按 Unicode 码点顺序比较标签', () => {
    assert.deepEqual(applyTagPreset(['😀', '\uFFFF', 'Articles'], 'reading'), [
      'article', 'articles', 'deep-dive', '\uFFFF', '😀',
    ])
  })

  it('省略原有标签时返回预设标签的新数组', () => {
    const result = applyTagPreset(undefined, 'reading')

    assert.deepEqual(result, ['article', 'deep-dive'])
    result.push('extra')
    assert.deepEqual(applyTagPreset(undefined, 'reading'), ['article', 'deep-dive'])
  })

  it('未知名称和继承的属性名均抛出 RangeError', () => {
    for (const name of ['missing', 'toString', '__proto__', undefined]) {
      assert.throws(() => applyTagPreset([], name), RangeError)
    }
  })
})
