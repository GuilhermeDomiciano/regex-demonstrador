import { useState, useEffect, useCallback } from 'react'
import { SLIDES } from '../data/slides.js'
import '../styles/slides.css'

/* ── individual slide type renderers ── */
function SlideCover({ slide }) {
  return (
    <div className="slide-cover">
      <div className="cover-badge">Linguagens Formais</div>
      <h1 className="cover-title">{slide.title}</h1>
      <p className="cover-subtitle">{slide.subtitle}</p>
      <p className="cover-meta">{slide.meta}</p>
      <div className="cover-decoration">
        {['[a-z]+', '\\d{3}', '(?<=@)\\w+', '^https?://', '(\\w+)\\1'].map(p => (
          <span key={p} className="cover-pattern">{p}</span>
        ))}
      </div>
    </div>
  )
}

function SlideIntro({ slide }) {
  return (
    <div className="slide-intro">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <ul className="bullet-list">
        {slide.bullets.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
      {slide.highlight && (
        <blockquote className="slide-quote" dangerouslySetInnerHTML={{ __html: mdBold(slide.highlight.replace(/^> /, '')) }} />
      )}
    </div>
  )
}

function SlideTimeline({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <div className="timeline">
        {slide.events.map((ev, i) => (
          <div key={i} className="timeline-item">
            <div className="timeline-year">{ev.year}</div>
            <div className="timeline-dot" />
            <div className="timeline-text" dangerouslySetInnerHTML={{ __html: mdBold(ev.text) }} />
          </div>
        ))}
      </div>
    </div>
  )
}

function SlideHierarchy({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <div className="hierarchy">
        {[...slide.levels].reverse().map((l) => (
          <div key={l.num} className="hierarchy-level" style={{ '--lvl-color': l.color, width: `${55 + l.num * 12}%` }}>
            <span className="hierarchy-num">Tipo {l.num}</span>
            <span className="hierarchy-label">{l.label}</span>
            <span className="hierarchy-example">{l.example}</span>
          </div>
        ))}
      </div>
      <p className="slide-note">{slide.note}</p>
    </div>
  )
}

function SlideAutomata({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <div className="two-col">
        {slide.types.map(t => (
          <div key={t.name} className="automata-card" style={{ '--card-color': t.color }}>
            <h3 className="automata-name">{t.name}</h3>
            <p className="automata-desc">{t.desc}</p>
          </div>
        ))}
      </div>
      <p className="slide-note">{slide.note}</p>
    </div>
  )
}

function SlideAnatomy({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <div className="anatomy-full">
        <code className="anatomy-regex">{slide.full}</code>
      </div>
      <div className="anatomy-grid">
        {slide.parts.map((p, i) => (
          <div key={i} className="anatomy-part">
            <code className="anatomy-token" style={{ color: p.color }}>{p.token}</code>
            <span className="anatomy-role">{p.role}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SlideTokens({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <div className="two-col">
        {slide.groups.map(g => (
          <div key={g.label} className="token-group">
            <h4 className="token-group-label">{g.label}</h4>
            {g.items.map(item => (
              <div key={item.token} className="token-row">
                <code className="token-code">{item.token}</code>
                <span className="token-desc">{item.desc}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function SlideClasses({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <div className="class-grid">
        {slide.examples.map((ex, i) => (
          <div key={i} className="class-card">
            <code className="class-pattern">{ex.pattern}</code>
            <span className="class-desc">{ex.desc}</span>
            <span className="class-sample" dangerouslySetInnerHTML={{ __html: ex.sample.replace(/\*\*([^*]+)\*\*/g, '<mark>$1</mark>') }} />
          </div>
        ))}
      </div>
      <p className="slide-note">{slide.note}</p>
    </div>
  )
}

function SlideQuant({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <table className="quant-table">
        <thead>
          <tr><th>Quantificador</th><th>Mín</th><th>Máx</th><th>Nome</th><th>Exemplo</th><th>Casa com</th></tr>
        </thead>
        <tbody>
          {slide.table.map(row => (
            <tr key={row.quant}>
              <td><code>{row.quant}</code></td>
              <td>{row.min}</td>
              <td>{row.max}</td>
              <td>{row.name}</td>
              <td><code>{row.ex}</code></td>
              <td className="quant-match">{row.match}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function SlideGreedy({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <div className="two-col">
        {slide.comparison.map(c => (
          <div key={c.label} className="greedy-card" style={{ '--gc': c.color }}>
            <h4 className="greedy-label">{c.label}</h4>
            <code className="greedy-pattern">{c.pattern}</code>
            <div className="greedy-input">Texto: <em>{c.text}</em></div>
            <div className="greedy-match">Match: <mark style={{ background: c.color, color: '#111' }}>{c.match}</mark></div>
            <p className="greedy-explain">{c.explain}</p>
          </div>
        ))}
      </div>
      <div className="lazy-forms">
        <span className="lazy-title">Formas lazy:</span>
        {slide.lazyForms.map(f => (
          <span key={f.greedy} className="lazy-chip">
            <code>{f.greedy}</code> → <code className="lazy-code">{f.lazy}</code>
          </span>
        ))}
      </div>
    </div>
  )
}

function SlideAnchors({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <div className="anchor-list">
        {slide.anchors.map(a => (
          <div key={a.token} className="anchor-row">
            <code className="anchor-token">{a.token}</code>
            <div className="anchor-info">
              <span className="anchor-desc">{a.desc}</span>
              <div className="anchor-ex">
                <code className="anchor-pattern">{a.ex}</code>
                <span className="anchor-match" dangerouslySetInnerHTML={{ __html: a.match.replace(/\*\*([^*]+)\*\*/g, '<mark>$1</mark>') }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SlideGroups({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <div className="group-list">
        {slide.types.map(t => (
          <div key={t.syntax} className="group-card">
            <code className="group-syntax">{t.syntax}</code>
            <div className="group-info">
              <strong className="group-name">{t.name}</strong>
              <p className="group-desc">{t.desc}</p>
              <div className="group-ex">
                <code>{t.ex}</code>
                <span className="group-result">→ {t.result}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="slide-note">{slide.note}</p>
    </div>
  )
}

function SlideBackref({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <div className="backref-list">
        {slide.examples.map((ex, i) => (
          <div key={i} className="backref-card">
            <code className="backref-pattern">{ex.pattern}</code>
            <p className="backref-desc">{ex.desc}</p>
            <div className="backref-test">
              <span className="backref-input">Texto: <em>{ex.test}</em></span>
              <span className="backref-match" dangerouslySetInnerHTML={{ __html: 'Match: ' + ex.match.replace(/\*\*([^*]+)\*\*/g, '<mark>$1</mark>') }} />
            </div>
          </div>
        ))}
      </div>
      <p className="slide-note warning">{slide.warning}</p>
    </div>
  )
}

function SlideLookaround({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <div className="look-grid">
        {slide.types.map(t => (
          <div key={t.syntax} className="look-card">
            <code className="look-syntax">{t.syntax}</code>
            <strong className="look-name">{t.name}</strong>
            <p className="look-desc">{t.desc}</p>
            <div className="look-ex">
              <code>{t.ex}</code>
              <span className="look-test">Texto: <em>{t.test}</em></span>
              <span className="look-match" dangerouslySetInnerHTML={{ __html: 'Match: ' + t.match.replace(/\*\*([^*]+)\*\*/g, '<mark>$1</mark>') }} />
            </div>
          </div>
        ))}
      </div>
      <p className="slide-note">{slide.note}</p>
    </div>
  )
}

function SlideFlags({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <div className="flags-grid">
        {slide.flags.map(f => (
          <div key={f.flag} className="flag-card">
            <code className="flag-char">/{f.flag}</code>
            <div className="flag-info">
              <strong>{f.name}</strong>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SlideComplex({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <div className="complex-list">
        {slide.examples.map((ex, i) => (
          <div key={i} className="complex-card">
            <h4 className="complex-title">{ex.title}</h4>
            <code className="complex-pattern">{ex.pattern}</code>
            <p className="complex-desc">{ex.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function SlideDanger({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-body" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <div className="danger-box">
        <div className="danger-header">Padrão perigoso</div>
        <code className="danger-pattern">{slide.danger.bad}</code>
        <div className="danger-input">Entrada: <em>"{slide.danger.input}"</em></div>
        <p className="danger-explain">{slide.danger.explain}</p>
      </div>
      <div className="fix-list">
        <h4 className="fix-title">Como evitar:</h4>
        {slide.fixes.map((f, i) => (
          <div key={i} className="fix-row">
            <strong className="fix-label">{f.label}</strong>
            <span className="fix-desc">{f.desc}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SlideTips({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <div className="tips-grid">
        {slide.tips.map((t, i) => (
          <div key={i} className="tip-card">
            <span className="tip-icon">{t.icon}</span>
            <strong className="tip-title">{t.title}</strong>
            <p className="tip-desc">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function SlideSummary({ slide }) {
  return (
    <div className="slide-generic">
      <h2 className="slide-title">{slide.title}</h2>
      <div className="summary-grid">
        {slide.columns.map(col => (
          <div key={col.title} className="summary-col" style={{ '--col-color': col.color }}>
            <h4 className="summary-col-title">{col.title}</h4>
            <ul className="summary-list">
              {col.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function SlideEnd({ slide, onClose }) {
  return (
    <div className="slide-cover slide-end">
      <h2 className="cover-title">{slide.title}</h2>
      <p className="cover-subtitle" dangerouslySetInnerHTML={{ __html: mdBold(slide.body) }} />
      <button className="cta-btn" onClick={onClose}>{slide.cta}</button>
    </div>
  )
}

/* ── renderer map ── */
const RENDERERS = {
  cover: SlideCover,
  intro: SlideIntro,
  timeline: SlideTimeline,
  hierarchy: SlideHierarchy,
  automata: SlideAutomata,
  anatomy: SlideAnatomy,
  tokens: SlideTokens,
  classes: SlideClasses,
  quant: SlideQuant,
  greedy: SlideGreedy,
  anchors: SlideAnchors,
  groups: SlideGroups,
  backref: SlideBackref,
  lookaround: SlideLookaround,
  flags: SlideFlags,
  complex: SlideComplex,
  danger: SlideDanger,
  tips: SlideTips,
  summary: SlideSummary,
  end: SlideEnd,
}

function mdBold(str) {
  return str.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>')
}

/* ── main slides page ── */
export default function SlidesPage({ onClose }) {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const total = SLIDES.length

  const go = useCallback((delta) => {
    setDir(delta)
    setIndex(i => Math.max(0, Math.min(total - 1, i + delta)))
  }, [total])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); go(1) }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(-1) }
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  const slide = SLIDES[index]
  const Renderer = RENDERERS[slide.type] || SlideIntro
  const progress = ((index) / (total - 1)) * 100

  return (
    <div className="slides-root">
      {/* progress bar */}
      <div className="slides-progress" style={{ width: `${progress}%` }} />

      {/* top bar */}
      <div className="slides-topbar">
        <span className="slides-counter">{index + 1} / {total}</span>
        <div className="slides-nav-pills">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              className={`nav-pill ${i === index ? 'active' : ''}`}
              onClick={() => { setDir(i > index ? 1 : -1); setIndex(i) }}
              title={s.title}
            />
          ))}
        </div>
        <button className="slides-close" onClick={onClose} title="Fechar (Esc)">✕</button>
      </div>

      {/* slide area */}
      <div className="slides-stage" key={index} data-dir={dir}>
        <Renderer slide={slide} onClose={onClose} />
      </div>

      {/* bottom nav */}
      <div className="slides-footer">
        <button className="nav-btn" onClick={() => go(-1)} disabled={index === 0}>← Anterior</button>
        <span className="slides-title-bar">{slide.title}</span>
        <button className="nav-btn" onClick={() => go(1)} disabled={index === total - 1}>Próximo →</button>
      </div>
    </div>
  )
}
