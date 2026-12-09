export const TAG_PRESETS = Object.freeze({
  engineering: Object.freeze(['architecture', 'backend', 'testing']),
  reading: Object.freeze(['article', 'deep-dive']),
})

function compareTags(a, b) {
  const left = Array.from(a)
  const right = Array.from(b)
  const length = Math.min(left.length, right.length)
  for (let index = 0; index < length; index += 1) {
    const diff = left[index].codePointAt(0) - right[index].codePointAt(0)
    if (diff !== 0) return diff
  }
  return left.length - right.length
}

export function applyTagPreset(existingTags = [], presetName) {
  if (typeof presetName !== 'string' || !Object.hasOwn(TAG_PRESETS, presetName)) {
    throw new RangeError('未知标签预设名称')
  }

  const tags = [...existingTags, ...TAG_PRESETS[presetName]].map((tag) => tag.toLowerCase())
  return [...new Set(tags)].sort(compareTags)
}
