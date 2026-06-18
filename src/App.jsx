import { useState } from 'react'
import RegexInput from './components/RegexInput.jsx'
import TextInput from './components/TextInput.jsx'
import HighlightedText from './components/HighlightedText.jsx'
import MatchResults from './components/MatchResults.jsx'
import ExamplesPanel from './components/ExamplesPanel.jsx'
import CheatSheet from './components/CheatSheet.jsx'
import SlidesPage from './pages/SlidesPage.jsx'
import { useRegex } from './hooks/useRegex.js'

const DEFAULT_PATTERN = '[\\w.+-]+@[\\w-]+\\.[\\w.]+'
const DEFAULT_FLAGS = 'g'
const DEFAULT_TEXT = 'Entre em contato: suporte@empresa.com ou vendas@loja.com.br'

export default function App() {
  const [pattern, setPattern] = useState(DEFAULT_PATTERN)
  const [flags, setFlags] = useState(DEFAULT_FLAGS)
  const [text, setText] = useState(DEFAULT_TEXT)
  const [tab, setTab] = useState('examples')
  const [showSlides, setShowSlides] = useState(false)

  const { matches, error, segments } = useRegex(pattern, flags, text)

  function handleExampleSelect({ pattern, flags, text }) {
    setPattern(pattern)
    setFlags(flags)
    setText(text)
  }

  if (showSlides) return <SlidesPage onClose={() => setShowSlides(false)} />

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <h1 className="app-title">
            <span className="title-slash">/</span>Regex<span className="title-slash">/</span>
          </h1>
          <p className="app-subtitle">Demonstrador Interativo de Expressões Regulares</p>
        </div>
        <button className="slides-btn" onClick={() => setShowSlides(true)}>
          ▶ Apresentação
        </button>
      </header>

      <main className="app-main">
        <section className="panel panel-left">
          <RegexInput
            pattern={pattern}
            flags={flags}
            error={error}
            onPatternChange={setPattern}
            onFlagsChange={setFlags}
          />
          <TextInput text={text} onChange={setText} />
          <HighlightedText segments={segments} matchCount={matches.length} />
          <MatchResults matches={matches} />
        </section>

        <aside className="panel panel-right">
          <div className="tab-bar">
            <button
              className={`tab-btn ${tab === 'examples' ? 'active' : ''}`}
              onClick={() => setTab('examples')}
            >
              Exemplos
            </button>
            <button
              className={`tab-btn ${tab === 'cheat' ? 'active' : ''}`}
              onClick={() => setTab('cheat')}
            >
              Referência
            </button>
          </div>
          {tab === 'examples'
            ? <ExamplesPanel onSelect={handleExampleSelect} />
            : <CheatSheet />}
        </aside>
      </main>
    </div>
  )
}
