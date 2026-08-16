/**
 * Format a Xiaohongshu note. Title counted by Unicode code points (max 20).
 * Node-runnable core; the dsh tool wraps the same function.
 */

const DEFAULT_LINK = 'https://github.com/guobinmengxiang-rgb/dsh-getting-started'

function countChars(text) {
  return Array.from(String(text)).length
}

function asParagraphs(body) {
  if (Array.isArray(body)) {
    return body.map((p) => String(p).trim()).filter(Boolean).join('\n\n')
  }
  return String(body ?? '').trim()
}

function asTags(tags) {
  if (!tags) return ''
  const list = Array.isArray(tags) ? tags : String(tags).split(/[\s,]+/)
  return list
    .map((t) => String(t).trim())
    .filter(Boolean)
    .map((t) => (t.startsWith('#') ? t : `#${t}`))
    .join(' ')
}

export function formatNote(input = {}) {
  const title = String(input.title ?? '').trim()
  if (!title) {
    throw new Error('title is required')
  }
  const n = countChars(title)
  if (n > 20) {
    throw new Error('title too long: ' + n + ' > 20')
  }
  const paragraphs = asParagraphs(input.body)
  if (!paragraphs) {
    throw new Error('body is required')
  }
  const link = input.link || DEFAULT_LINK
  const tagLine = asTags(input.tags)
  const parts = [title, '', paragraphs, '', '课程：' + link]
  if (tagLine) parts.push(tagLine)
  return parts.join('\n')
}

export { countChars, DEFAULT_LINK }
