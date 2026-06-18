import FlagSelector from './FlagSelector.jsx'

export default function RegexInput({ pattern, flags, error, onPatternChange, onFlagsChange }) {
  return (
    <div className="regex-input-block">
      <label className="input-label">Expressão Regular</label>
      <div className={`regex-field ${error ? 'has-error' : ''}`}>
        <span className="delimiter">/</span>
        <input
          className="regex-text-input"
          value={pattern}
          onChange={e => onPatternChange(e.target.value)}
          placeholder="Digite o padrão regex..."
          spellCheck={false}
          autoComplete="off"
        />
        <span className="delimiter">/</span>
        <span className="flags-inline">{flags}</span>
      </div>
      {error && <p className="error-msg">{error}</p>}
      <FlagSelector flags={flags} onChange={onFlagsChange} />
    </div>
  )
}
