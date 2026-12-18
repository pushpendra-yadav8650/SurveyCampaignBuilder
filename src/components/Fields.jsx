import React from 'react'

// Small reusable controls keep the forms consistent and easy to read.
export function Field({ label, value, onChange, type = 'text', min, max, step, options, suffix, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      {type === 'select' ? (
        <select value={value} onChange={e => onChange(e.target.value)}>
          {options.map(item => <option key={item.value ?? item} value={item.value ?? item}>{item.label ?? item}</option>)}
        </select>
      ) : type === 'textarea' ? (
        <textarea value={value} placeholder={placeholder} onChange={e => onChange(e.target.value)} rows="3" />
      ) : type === 'color' ? (
        <div className="color-field">
          <input type="color" value={value} onChange={e => onChange(e.target.value)} />
          <span>{value.toUpperCase()}</span>
        </div>
      ) : (
        <div className="input-wrap">
          <input type={type} value={value} min={min} max={max} step={step} placeholder={placeholder}
            onChange={e => onChange(type === 'number' ? Math.max(min ?? 0, Math.min(max ?? Infinity, Number(e.target.value))) : e.target.value)} />
          {suffix && <span className="suffix">{suffix}</span>}
        </div>
      )}
    </label>
  )
}

export function Toggle({ label, description, checked, onChange }) {
  return (
    <label className="toggle-row">
      <span><strong>{label}</strong>{description && <small>{description}</small>}</span>
      <input type="checkbox" className="switch" checked={checked} onChange={e => onChange(e.target.checked)} />
    </label>
  )
}

export function Panel({ title, description, children, open = false }) {
  return (
    <details className="panel" open={open || undefined}>
      <summary><div><strong>{title}</strong>{description && <small>{description}</small>}</div><span className="chevron">⌄</span></summary>
      <div className="panel-body">{children}</div>
    </details>
  )
}

export function MediaUpload({ label, media, onChange, accept, allowLottie = false }) {
  const [error, setError] = React.useState('')

  function readFile(event) {
    const file = event.target.files[0]
    if (!file) return
    const extension = file.name.split('.').pop().toLowerCase()
    const valid = allowLottie ? ['png', 'jpg', 'jpeg', 'gif', 'json'] : ['png', 'jpg', 'jpeg', 'gif', 'svg']
    if (!valid.includes(extension)) {
      setError('Please choose a supported file type.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (extension === 'json') {
        try {
          const data = JSON.parse(reader.result)
          if (!Array.isArray(data.layers)) throw new Error()
          onChange({ name: file.name, type: 'lottie', data })
        } catch {
          setError('Please choose a valid Lottie JSON file.')
        }
      } else {
        onChange({ name: file.name, type: 'image', url: reader.result })
      }
    }
    setError('')
    if (extension === 'json') reader.readAsText(file)
    else reader.readAsDataURL(file)
    event.target.value = ''
  }
  return (
    <div className="upload-field">
      <span className="field-label">{label}</span>
      <label className="upload-box">
        <span className="upload-icon">↑</span>
        <span><strong>{media ? 'Replace file' : 'Choose a file'}</strong><small>{allowLottie ? 'PNG, JPG, JPEG, GIF or Lottie JSON' : 'PNG, JPG, JPEG, GIF or SVG'}</small></span>
        <input aria-label={label} type="file" accept={accept} onChange={readFile} />
      </label>
      {media && <div className="file-name"><span>{media.name}</span><button className="text-button danger" onClick={() => onChange(null)}>Remove</button></div>}
      {error && <small className="error">{error}</small>}
    </div>
  )
}
