import { useMemo } from 'react'

export function useRegex(pattern, flags, text) {
  return useMemo(() => {
    if (!pattern || !text) return { matches: [], error: null, segments: [] }

    try {
      const regex = new RegExp(pattern, flags)
      const matches = []

      if (flags.includes('g')) {
        let match
        while ((match = regex.exec(text)) !== null) {
          matches.push({
            value: match[0],
            index: match.index,
            end: match.index + match[0].length,
            groups: match.slice(1),
            namedGroups: match.groups || {},
          })
          if (match[0].length === 0) regex.lastIndex++
        }
      } else {
        const match = regex.exec(text)
        if (match) {
          matches.push({
            value: match[0],
            index: match.index,
            end: match.index + match[0].length,
            groups: match.slice(1),
            namedGroups: match.groups || {},
          })
        }
      }

      const segments = buildSegments(text, matches)

      return { matches, error: null, segments }
    } catch (e) {
      return { matches: [], error: e.message, segments: [] }
    }
  }, [pattern, flags, text])
}

function buildSegments(text, matches) {
  if (matches.length === 0) return [{ text, highlight: false }]

  const segments = []
  let cursor = 0

  for (const match of matches) {
    if (cursor < match.index) {
      segments.push({ text: text.slice(cursor, match.index), highlight: false })
    }
    segments.push({ text: match.value, highlight: true, matchIndex: matches.indexOf(match) })
    cursor = match.end
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), highlight: false })
  }

  return segments
}
