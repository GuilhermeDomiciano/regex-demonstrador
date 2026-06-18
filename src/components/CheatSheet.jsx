const TOKENS = [
  { token: '.', desc: 'Qualquer caractere (exceto \\n)' },
  { token: '\\d', desc: 'Dígito [0-9]' },
  { token: '\\w', desc: 'Palavra [a-zA-Z0-9_]' },
  { token: '\\s', desc: 'Espaço em branco' },
  { token: '\\D \\W \\S', desc: 'Negação dos anteriores' },
  { token: '^', desc: 'Início da string/linha' },
  { token: '$', desc: 'Fim da string/linha' },
  { token: '\\b', desc: 'Limite de palavra' },
  { token: '*', desc: 'Zero ou mais (greedy)' },
  { token: '+', desc: 'Um ou mais (greedy)' },
  { token: '?', desc: 'Zero ou um' },
  { token: '{n,m}', desc: 'Entre n e m vezes' },
  { token: '[abc]', desc: 'Classe de caracteres' },
  { token: '[^abc]', desc: 'Classe negada' },
  { token: 'a|b', desc: 'Alternância (a ou b)' },
  { token: '(abc)', desc: 'Grupo de captura' },
  { token: '(?:abc)', desc: 'Grupo sem captura' },
  { token: '(?<n>…)', desc: 'Grupo nomeado' },
  { token: '(?=…)', desc: 'Lookahead positivo' },
  { token: '(?!…)', desc: 'Lookahead negativo' },
]

export default function CheatSheet() {
  return (
    <div className="cheat-sheet">
      <div className="section-header">
        <span className="section-title">Referência Rápida</span>
      </div>
      <div className="cheat-grid">
        {TOKENS.map(({ token, desc }) => (
          <div key={token} className="cheat-row">
            <code className="cheat-token">{token}</code>
            <span className="cheat-desc">{desc}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
