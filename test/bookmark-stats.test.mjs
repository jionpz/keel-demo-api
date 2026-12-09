import assert from 'node:assert/strict'
import { it } from 'node:test'
import { summarizeBookmarks } from '../src/bookmark-stats.js'

it('空列表返回零计数、零完成率和 null 更新时间', () => {
  assert.deepEqual(summarizeBookmarks([]), {
    total: 0,
    unread: 0,
    reading: 0,
    done: 0,
    completionRatio: 0,
    latestUpdatedAt: null,
  })
})

it('聚合混合状态、舍入完成率并选出最新更新时间，保持输入原样', () => {
  const bookmarks = Object.freeze([
    Object.freeze({ status: 'reading', updatedAt: '2026-11-11T09:00:00.000+08:00' }),
    Object.freeze({ status: 'done', updatedAt: '2026-11-11T03:00:00.000Z' }),
    Object.freeze({ status: 'unread', updatedAt: '2026-11-11T00:00:00.000Z' }),
    Object.freeze({ status: 'reading', updatedAt: '2026-11-11T02:00:00.000Z' }),
    Object.freeze({ status: 'unread', updatedAt: '2026-11-11T00:00:00.000Z' }),
    Object.freeze({ status: 'reading', updatedAt: '2026-11-11T02:00:00.000Z' }),
  ])

  assert.deepEqual(summarizeBookmarks(bookmarks), {
    total: 6,
    unread: 2,
    reading: 3,
    done: 1,
    completionRatio: 0.1667,
    latestUpdatedAt: '2026-11-11T03:00:00.000Z',
  })
})
