export default function MatchResults({ matches }) {
  if (matches.length === 0) return null

  return (
    <div className="match-results">
      <div className="section-header">
        <span className="section-title">Detalhes das Correspondências</span>
      </div>
      <div className="match-list">
        {matches.map((m, i) => (
          <div key={i} className="match-item">
            <div className="match-header">
              <span className="match-num">#{i + 1}</span>
              <code className="match-value">{m.value || '(vazio)'}</code>
              <span className="match-pos">pos {m.index}–{m.end - 1}</span>
            </div>
            {m.groups.length > 0 && (
              <div className="match-groups">
                {m.groups.map((g, gi) => (
                  <span key={gi} className="group-tag">
                    Grupo {gi + 1}: <code>{g ?? 'undefined'}</code>
                  </span>
                ))}
              </div>
            )}
            {Object.keys(m.namedGroups).length > 0 && (
              <div className="match-groups">
                {Object.entries(m.namedGroups).map(([name, val]) => (
                  <span key={name} className="group-tag named">
                    ?&lt;{name}&gt;: <code>{val ?? 'undefined'}</code>
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
