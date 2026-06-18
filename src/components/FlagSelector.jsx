const ALL_FLAGS = [
  { key: 'g', label: 'g', title: 'Global — encontra todas as ocorrências' },
  { key: 'i', label: 'i', title: 'Insensível a maiúsculas/minúsculas' },
  { key: 'm', label: 'm', title: 'Multilinha — ^ e $ testam cada linha' },
  { key: 's', label: 's', title: 'Dotall — . também captura quebra de linha' },
  { key: 'u', label: 'u', title: 'Unicode — trata padrão como sequência Unicode' },
]

export default function FlagSelector({ flags, onChange }) {
  function toggle(key) {
    if (flags.includes(key)) {
      onChange(flags.replace(key, ''))
    } else {
      onChange(flags + key)
    }
  }

  return (
    <div className="flag-selector">
      <span className="flag-label">Flags:</span>
      {ALL_FLAGS.map(({ key, label, title }) => (
        <button
          key={key}
          title={title}
          className={`flag-btn ${flags.includes(key) ? 'active' : ''}`}
          onClick={() => toggle(key)}
          type="button"
        >
          {label}
        </button>
      ))}
    </div>
  )
}
