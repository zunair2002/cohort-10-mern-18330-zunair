export const RICH_TEXT_PREFIX = 'stacknote:richtext:v1:'

export function readDocument(value) {
  if (typeof value !== 'string' || !value.startsWith(RICH_TEXT_PREFIX)) return null
  try {
    const document = JSON.parse(value.slice(RICH_TEXT_PREFIX.length))
    return document?.type === 'doc' && Array.isArray(document.content) ? document : null
  } catch { return null }
}

export function notePlainText(value) {
  const document = readDocument(value)
  if (!document) return value || ''
  function extract(node) {
    if (node.type === 'text') return node.text || ''
    if (node.type === 'hardBreak') return '\n'
    return (node.content || []).map(extract).join('') + (['paragraph', 'heading', 'listItem'].includes(node.type) ? '\n' : '')
  }
  return extract(document).trim()
}
