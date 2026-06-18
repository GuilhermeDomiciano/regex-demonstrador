export default function HighlightedText({ segments, matchCount }) {
  if (segments.length === 0) {
    return (
      <div className="highlighted-block">
        <div className="section-header">
          <span className="section-title">Resultado</span>
        </div>
        <div className="highlighted-text empty">Aguardando expressão e texto...</div>
      </div>
    )
  }

  const colors = ['#ffd54f', '#80deea', '#ef9a9a', '#a5d6a7', '#ce93d8', '#ffcc80']

  let matchIdx = 0
  return (
    <div className="highlighted-block">
      <div className="section-header">
        <span className="section-title">Resultado</span>
        <span className="match-badge">{matchCount} correspondência{matchCount !== 1 ? 's' : ''}</span>
      </div>
      <div className="highlighted-text">
        {segments.map((seg, i) => {
          if (!seg.highlight) return <span key={i}>{seg.text}</span>
          const color = colors[seg.matchIndex % colors.length]
          return (
            <mark key={i} style={{ background: color }} title={`Match #${seg.matchIndex + 1}`}>
              {seg.text}
            </mark>
          )
        })}
      </div>
    </div>
  )
}
