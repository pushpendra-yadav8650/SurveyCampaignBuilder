import React, { useState } from 'react'
import { initialQuestions, initialThankYou, initialStyles, makeQuestion } from './defaults'
import ContentEditor from './components/ContentEditor'
import StylingEditor from './components/StylingEditor'
import Preview from './components/Preview'

export default function App() {
  const [tab, setTab] = useState('content')
  const [questions, setQuestions] = useState(initialQuestions)
  const [thankYou, setThankYou] = useState(initialThankYou)
  const [styles, setStyles] = useState(initialStyles)
  const [page, setPage] = useState(0)

  // State stays in App, so editors and preview always use the same values.
  function changeCount(count) {
    if (!Number.isFinite(count)) return
    count = Math.max(1, Math.floor(count))
    setQuestions(previous => {
      const next = previous.slice(0, count)
      while (next.length < count) next.push(makeQuestion(next.length + 1))
      return next.map(question => ({
        ...question,
        logic: question.logic.filter(rule => rule.target === 'next' || rule.target === 'end' || Number(rule.target) < count),
      }))
    })
    if (typeof page === 'number' && page >= count) setPage(count - 1)
  }

  function updateQuestion(index, changes) {
    setQuestions(previous => previous.map((question, i) => i === index ? { ...question, ...changes } : question))
  }

  function updateThankYou(changes) {
    setThankYou(previous => ({ ...previous, ...changes }))
    if (changes.enabled !== false) setPage('thanks')
  }

  function updateStyle(section, name, value) {
    if (['thanksTitle', 'thanksSubtitle', 'image', 'thanksButton'].includes(section)) {
      if (thankYou.enabled) setPage('thanks')
    } else if (!['appearance', 'cross'].includes(section) && page === 'thanks') {
      setPage(0)
    }
    setStyles(previous => ({
      ...previous,
      [section]: { ...previous[section], [name]: value },
    }))
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true"><span /><span /><span /></div>
          <div><strong>Survey Builder</strong><small>Campaign workspace</small></div>
        </div>
        <span className="header-status"><span className="status-dot" /> Live editing</span>
      </header>
      <main className="workspace">
        <section className="editor-region">
          <div className="editor-heading">
            <h1>Survey campaign</h1>
            <p>Configure your questions and customize the look of your survey.</p>
          </div>
          <nav className="tabs" aria-label="Editor tabs">
            <button className={tab === 'content' ? 'active' : ''} aria-pressed={tab === 'content'} onClick={() => setTab('content')}><span aria-hidden="true">▤</span> Content</button>
            <button className={tab === 'styling' ? 'active' : ''} aria-pressed={tab === 'styling'} onClick={() => setTab('styling')}><span aria-hidden="true">◐</span> Styling</button>
          </nav>
          <div className="editor-scroll">
            {tab === 'content' ? <ContentEditor questions={questions} changeCount={changeCount} updateQuestion={updateQuestion} thankYou={thankYou}
              updateThankYou={updateThankYou} page={page} setPage={setPage} /> :
              <StylingEditor styles={styles} updateStyle={updateStyle} setPage={setPage} thankYouEnabled={thankYou.enabled} />}
          </div>
        </section>
        <Preview questions={questions} thankYou={thankYou} styles={styles} page={page} setPage={setPage} />
      </main>
    </div>
  )
}
