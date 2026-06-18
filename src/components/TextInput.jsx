export default function TextInput({ text, onChange }) {
  return (
    <div className="text-input-block">
      <label className="input-label">Texto de Teste</label>
      <textarea
        className="text-area"
        value={text}
        onChange={e => onChange(e.target.value)}
        placeholder="Digite o texto para testar a expressão..."
        rows={5}
        spellCheck={false}
      />
    </div>
  )
}
