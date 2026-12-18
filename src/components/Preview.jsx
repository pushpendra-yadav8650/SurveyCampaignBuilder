import React, { useEffect, useRef, useState } from 'react'

// Converts the editor's form values into ordinary React inline styles.
function corners(style) {
  return { borderRadius: `${style.tl}px ${style.tr}px ${style.br}px ${style.bl}px` }
}
function margins(style) {
  return { marginTop: style.mt, marginBottom: style.mb, marginLeft: style.ml, marginRight: style.mr }
}
function typography(style) {
  return {
    color: style.color || style.text, fontFamily: style.font, fontSize: style.size,
    fontWeight: style.bold ? 'bold' : style.weight, fontStyle: style.italic ? 'italic' : 'normal',
    textDecoration: style.underline ? 'underline' : 'none', textAlign: style.align,
  }
}
function surface(style) {
  return { ...typography(style), backgroundColor: style.bg, border: `${style.borderWidth}px solid ${style.border}` }
}

function PreviewButton({ style, children, onClick }) {
  return <div className="preview-button-row" style={{ justifyContent: style.align === 'left' ? 'flex-start' : style.align === 'right' ? 'flex-end' : 'center' }}>
    <button className="survey-cta" style={{
      ...surface(style), ...corners(style), ...margins(style),
      height: style.height, width: style.full ? '100%' : style.width,
    }} onClick={onClick}>{children}</button>
  </div>
}

function LottieMedia({ data }) {
  const container = useRef(null)
  useEffect(() => {
    let animation
    let cancelled = false
    import('lottie-web/build/player/lottie_light').then(({ default: lottie }) => {
      if (!cancelled && container.current) animation = lottie.loadAnimation({
        container: container.current, renderer: 'svg', loop: true, autoplay: true, animationData: JSON.parse(JSON.stringify(data)),
      })
    }).catch(() => {})
    return () => { cancelled = true; animation?.destroy() }
  }, [data])
  return <div ref={container} className="lottie-media" aria-label="Lottie animation" />
}

export default function Preview({ questions, thankYou, styles, page, setPage }) {
  const [answers, setAnswers] = useState({})
  const [comments, setComments] = useState({})
  const [closed, setClosed] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const timer = useRef(null)
  const question = questions[page]
  const selected = (answers[page] || []).filter(index => index < (question?.options.length || 0))
  const isThanks = page === 'thanks'

  useEffect(() => {
    setClosed(false)
  }, [page, questions, styles, thankYou])
  useEffect(() => () => clearTimeout(timer.current), [])

  function choose(index) {
    const next = styles.options.layout === 'checkbox'
      ? selected.includes(index) ? selected.filter(item => item !== index) : [...selected, index]
      : [index]
    setAnswers(previous => ({ ...previous, [page]: next }))
  }
  function finish() {
    if (thankYou.enabled) setPage('thanks')
    else setClosed(true)
  }
  function submit() {
    const rule = question.logic.find(rule => selected.includes(rule.option))
    if (rule?.target === 'end') finish()
    else if (rule && rule.target !== 'next' && questions[Number(rule.target)]) setPage(Number(rule.target))
    else if (page + 1 < questions.length) setPage(page + 1)
    else finish()
  }
  function replay() {
    clearTimeout(timer.current)
    setAnswers({})
    setComments({})
    setPage(0)
    setClosed(false)
    if (styles.appearance.delay > 0) {
      // Delay is applied when testing a fresh survey, not while editing.
      timer.current = setTimeout(() => setWaiting(false), styles.appearance.delay * 1000)
      setWaiting(true)
    } else setWaiting(false)
  }
  function thankYouAction() {
    if (thankYou.redirect === 'url') {
      try {
        const url = new URL(thankYou.url)
        if (['http:', 'https:'].includes(url.protocol)) window.open(url.href, '_blank', 'noopener,noreferrer')
      } catch { /* Invalid URL: just close the survey. */ }
    }
    setClosed(true)
  }
  const cross = styles.cross
  const appearance = styles.appearance
  const backdrop = appearance.backdrop + Math.round(appearance.opacity * 2.55).toString(16).padStart(2, '0')

  return (
    <aside className="preview-region">
      <div className="preview-heading">
        <div><h2>Live preview</h2><p>Changes appear instantly.</p></div>
        <span className="live-indicator"><i /> Live</span>
      </div>
      <div className="preview-controls">
        <label><span className="sr-only">Preview screen</span><select value={page} onChange={e => {
          setPage(e.target.value === 'thanks' ? 'thanks' : Number(e.target.value))
          setClosed(false); setWaiting(false); clearTimeout(timer.current)
        }}>
          {questions.map((_, index) => <option key={index} value={index}>Question {index + 1}</option>)}
          {thankYou.enabled && <option value="thanks">Thank you page</option>}
        </select></label>
        <button className="replay-button" onClick={replay}>↻ Replay</button>
      </div>
      <div className="phone">
        <div className="phone-screen">
          <div className="phone-status"><strong>9:41</strong><div className="phone-notch" /><span>▴▴▴ &nbsp;▰</span></div>
          <div className="sample-screen">
            <div className="sample-logo"><span>◈</span> Acme</div>
            <div className="sample-card"><div className="sample-heading" /><div className="sample-line" /><div className="sample-line short" /></div>
            <div className="sample-card"><div className="sample-heading" /><div className="sample-line" /><div className="sample-line short" /></div>
          </div>
          {!closed && !waiting && <div className="survey-overlay" style={{ backgroundColor: backdrop }}>
            <div className="survey-card" style={{ backgroundColor: appearance.bg, ...corners(appearance) }}>
              {cross.enabled && <div className="cross-row">
                <button className="survey-cross" aria-label="Close survey" onClick={() => setClosed(true)} style={{
                  ...margins(cross), width: cross.size, height: cross.size,
                  color: cross.color, backgroundColor: cross.fill,
                  border: `1px solid ${cross.stroke}`,
                  borderRadius: cross.type === 'circle' ? '50%' : cross.type === 'square' ? 3 : cross.type === 'plain' ? 0 : 8,
                  borderStyle: cross.type === 'plain' ? 'none' : 'solid',
                  fontSize: cross.size * 0.78,
                }}>{cross.icon ? <img src={cross.icon.url} alt="" /> : '×'}</button>
              </div>}
              {isThanks ? <>
                {thankYou.media && <div className="thanks-media" style={{ ...margins(styles.image), width: styles.image.width, height: styles.image.height }}>
                  {thankYou.media.type === 'lottie' ? <LottieMedia data={thankYou.media.data} /> : <img src={thankYou.media.url} alt="Thank you media" />}
                </div>}
                <h3 style={{ ...typography(styles.thanksTitle), ...margins(styles.thanksTitle) }}>{thankYou.title}</h3>
                <p style={{ ...typography(styles.thanksSubtitle), ...margins(styles.thanksSubtitle) }}>{thankYou.subtitle}</p>
                <PreviewButton style={styles.thanksButton} onClick={thankYouAction}>{thankYou.buttonText}</PreviewButton>
              </> : question && <>
                <div className="survey-progress">
                  <span>Question {page + 1} of {questions.length}</span>
                  <div><i style={{ width: `${(page + 1) / questions.length * 100}%`, backgroundColor: styles.cta.bg }} /></div>
                </div>
                <h3 style={{ ...typography(styles.title), ...margins(styles.title) }}>{question.title}</h3>
                <p style={{ ...typography(styles.subtitle), ...margins(styles.subtitle) }}>{question.subtitle}</p>
                <div className={'survey-options ' + (styles.options.layout === 'alternative' ? 'two-columns' : '')} style={{ gap: styles.options.gap }}>
                  {question.options.map((option, index) => {
                    const checked = selected.includes(index)
                    const style = checked ? styles.selected : styles.unselected
                    return <button key={index} aria-pressed={checked} className="survey-option" onClick={() => choose(index)}
                      style={{ ...surface(style), ...corners(styles.options), minHeight: styles.options.height, gap: styles.options.bulletGap,
                        justifyContent: style.align === 'center' ? 'center' : style.align === 'right' ? 'flex-end' : 'flex-start' }}>
                      {['radio', 'checkbox'].includes(styles.options.layout) && <span className={'survey-bullet ' + styles.options.layout} style={{ borderColor: style.border, backgroundColor: checked ? style.border : 'transparent', color: style.bg }}>{checked ? styles.options.layout === 'checkbox' ? '✓' : '•' : ''}</span>}
                      <span>{option}</span>
                    </button>
                  })}
                </div>
                {question.comments && <textarea className="survey-comment" aria-label="Additional comments" placeholder="Additional comments..." rows="3" style={surface(styles.comment)} value={comments[page] || ''} onChange={e => setComments(previous => ({ ...previous, [page]: e.target.value }))} />}
                <PreviewButton style={styles.cta} onClick={submit}>{question.buttonText}</PreviewButton>
              </>}
            </div>
          </div>}
          {(closed || waiting) && <div className="preview-message">{waiting ? 'Waiting for survey…' : 'Survey closed'}<button onClick={replay}>Replay survey</button></div>}
          <div className="home-bar" />
        </div>
      </div>
      <div className="preview-footer">
        <span>Mobile preview</span><span>Interactive</span>
      </div>
      <p className="preview-note">Select an option and continue to test your survey flow.</p>
    </aside>
  )
}
