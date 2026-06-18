const EXAMPLES = [
  {
    category: 'E-mail & URLs',
    items: [
      { label: 'E-mail', pattern: '[\\w.+-]+@[\\w-]+\\.[\\w.]+', flags: 'g', text: 'Contato: joao@email.com ou maria.silva@empresa.com.br' },
      { label: 'URL', pattern: 'https?:\\/\\/[^\\s]+', flags: 'g', text: 'Visite https://exemplo.com ou http://site.org/pagina' },
    ],
  },
  {
    category: 'Números',
    items: [
      { label: 'Inteiros', pattern: '-?\\d+', flags: 'g', text: 'Temperatura: -5, 0, 42 e 100 graus' },
      { label: 'CEP brasileiro', pattern: '\\d{5}-\\d{3}', flags: 'g', text: 'CEP: 01310-100 ou 20040-020' },
      { label: 'CPF', pattern: '\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}', flags: 'g', text: 'CPF: 123.456.789-09 e 987.654.321-00' },
    ],
  },
  {
    category: 'Texto',
    items: [
      { label: 'Palavras duplicadas', pattern: '\\b(\\w+)\\s+\\1\\b', flags: 'gi', text: 'Este é é um teste teste de palavras duplicadas duplicadas.' },
      { label: 'HTML tags', pattern: '<[^>]+>', flags: 'g', text: '<h1>Título</h1><p class="intro">Parágrafo</p>' },
      { label: 'Grupos nomeados', pattern: '(?<dia>\\d{2})\\/(?<mes>\\d{2})\\/(?<ano>\\d{4})', flags: 'g', text: 'Data: 18/06/2026 e 01/01/2025' },
    ],
  },
  {
    category: 'Âncoras',
    items: [
      { label: 'Início de linha', pattern: '^\\w+', flags: 'gm', text: 'primeira linha\nsegunda linha\nterceira linha' },
      { label: 'Limites de palavra', pattern: '\\bJava\\b', flags: 'gi', text: 'Java é diferente de JavaScript e JavaEE.' },
    ],
  },
]

export default function ExamplesPanel({ onSelect }) {
  return (
    <div className="examples-panel">
      <div className="section-header">
        <span className="section-title">Exemplos Prontos</span>
      </div>
      {EXAMPLES.map(({ category, items }) => (
        <div key={category} className="example-category">
          <h4 className="example-cat-title">{category}</h4>
          <div className="example-chips">
            {items.map(ex => (
              <button
                key={ex.label}
                className="example-chip"
                onClick={() => onSelect(ex)}
                type="button"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
