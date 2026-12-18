import React from 'react'
import { Field, Panel, Toggle, MediaUpload } from './Fields'

const fonts = ['Arial', 'Georgia', 'Verdana', 'Tahoma', 'Times New Roman', 'Courier New', 'Trebuchet MS']
const alignments = ['left', 'center', 'right']
const weights = ['400', '500', '600', '700', '900']

export default function StylingEditor({ styles, updateStyle, setPage, thankYouEnabled }) {
  const group = key => ({ values: styles[key], change: (name, value) => updateStyle(key, name, value) })
  return (
    <div className="editor-sections">
      <Panel title="Appearance" description="Survey background, corners and backdrop." open>
        <Appearance {...group('appearance')} />
      </Panel>
      <Panel title="Question title styling"><TextStyle {...group('title')} /></Panel>
      <Panel title="Subtitle styling"><TextStyle {...group('subtitle')} /></Panel>
      <Panel title="Option list style"><OptionLayout {...group('options')} /></Panel>
      <Panel title="Selected option styling"><SurfaceStyle {...group('selected')} /></Panel>
      <Panel title="Unselected option styling"><SurfaceStyle {...group('unselected')} /></Panel>
      <Panel title="Additional comment styling"><SurfaceStyle {...group('comment')} /></Panel>
      <Panel title="CTA button styling"><ButtonStyle {...group('cta')} /></Panel>
      <Panel title="Cross button styling"><CrossStyle {...group('cross')} /></Panel>
      <Panel title="Thank you page styling" description="Customize the final screen.">
        {thankYouEnabled ? <button className="text-button preview-link" onClick={() => setPage('thanks')}>View thank you page →</button> : <p className="hint">Enable the thank you page in Content to preview these styles.</p>}
        <h4>Title</h4><TextStyle {...group('thanksTitle')} />
        <h4>Subtitle</h4><TextStyle {...group('thanksSubtitle')} />
        <h4>Image</h4><ImageStyle {...group('image')} />
        <h4>Thank you button</h4><ButtonStyle {...group('thanksButton')} />
      </Panel>
    </div>
  )
}

// These helpers render the same form fields for different style sections.
function Color({ label, name, values, change }) {
  return <Field label={label} type="color" value={values[name]} onChange={value => change(name, value)} />
}
function NumberField({ label, name, values, change, min = 0, max = 400, suffix = 'px', step = 1 }) {
  return <Field label={label} type="number" min={min} max={max} step={step} suffix={suffix} value={values[name]} onChange={value => change(name, value)} />
}
function SelectField({ label, name, values, change, options }) {
  return <Field label={label} type="select" options={options} value={values[name]} onChange={value => change(name, value)} />
}
function Corners(props) {
  return <><h4>Corner radius</h4><div className="field-grid">
    <NumberField label="Top left" name="tl" {...props} /><NumberField label="Top right" name="tr" {...props} />
    <NumberField label="Bottom left" name="bl" {...props} /><NumberField label="Bottom right" name="br" {...props} />
  </div></>
}
function Margins(props) {
  return <><h4>Margins</h4><div className="field-grid">
    <NumberField label="Top" name="mt" {...props} /><NumberField label="Bottom" name="mb" {...props} />
    <NumberField label="Left" name="ml" {...props} /><NumberField label="Right" name="mr" {...props} />
  </div></>
}
function Typography(props) {
  const { values, change } = props
  return <>
    <div className="field-grid">
      <SelectField label="Font family" name="font" options={fonts} {...props} />
      <NumberField label="Font size" name="size" min={8} max={60} {...props} />
      <SelectField label="Font weight" name="weight" options={weights} {...props} />
      <SelectField label="Alignment" name="align" options={alignments} {...props} />
    </div>
    <div className="font-style">
      <span className="field-label">Font style</span>
      <div className="format-buttons">
        {['bold', 'italic', 'underline'].map(name => <button key={name} className={'format-button ' + (values[name] ? 'active' : '')}
          aria-label={name} aria-pressed={values[name]} onClick={() => change(name, !values[name])}
          style={{ fontWeight: name === 'bold' ? 700 : 400, fontStyle: name === 'italic' ? 'italic' : 'normal', textDecoration: name === 'underline' ? 'underline' : 'none' }}>{name[0].toUpperCase()}</button>)}
      </div>
    </div>
  </>
}
function TextStyle(props) {
  return <><Color label="Text color" name="color" {...props} /><Typography {...props} /><Margins {...props} /></>
}
function Appearance(props) {
  return <>
    <Color label="Background color" name="bg" {...props} />
    <Corners {...props} />
    <h4>Display</h4>
    <NumberField label="Delay" name="delay" max={60} suffix="sec" {...props} />
    <h4>Backdrop</h4>
    <div className="field-grid"><Color label="Backdrop color" name="backdrop" {...props} /><NumberField label="Opacity" name="opacity" max={100} suffix="%" {...props} /></div>
    <p className="hint">Use Replay in the preview to test the display delay.</p>
  </>
}
function SurfaceStyle(props) {
  return <>
    <div className="field-grid">
      <Color label="Border color" name="border" {...props} /><Color label="Text color" name="text" {...props} />
      <Color label="Background color" name="bg" {...props} /><NumberField label="Border width" name="borderWidth" max={12} {...props} />
    </div>
    <Typography {...props} />
  </>
}
function OptionLayout(props) {
  return <>
    <SelectField label="Option layout" name="layout" options={[
      { value: 'radio', label: 'Radio style' }, { value: 'checkbox', label: 'Checkbox style' },
      { value: 'filled', label: 'Filled option' }, { value: 'alternative', label: 'Alternative layout (two columns)' },
    ]} {...props} />
    <div className="field-grid">
      <NumberField label="Option height" name="height" min={20} {...props} />
      <NumberField label="Bullet spacing" name="bulletGap" {...props} />
      <NumberField label="Option spacing" name="gap" {...props} />
    </div>
    <Corners {...props} />
  </>
}
function ButtonStyle(props) {
  return <>
    <Toggle label="Occupy full width" checked={props.values.full} onChange={value => props.change('full', value)} />
    <SurfaceStyle {...props} />
    <div className="field-grid"><NumberField label="Height" name="height" min={20} {...props} /><NumberField label="Width" name="width" min={20} {...props} /></div>
    <Corners {...props} /><Margins {...props} />
  </>
}
function CrossStyle(props) {
  const { values, change } = props
  return <>
    <Toggle label="Enable cross button" checked={values.enabled} onChange={value => change('enabled', value)} />
    <SelectField label="Cross button style" name="type" options={['plain', 'circle', 'square', 'outlined']} {...props} />
    <MediaUpload label="Upload custom cross icon" media={values.icon} accept=".png,.jpg,.jpeg,.gif,.svg" onChange={value => change('icon', value)} />
    <div className="field-grid">
      <Color label="Cross color" name="color" {...props} /><Color label="Fill color" name="fill" {...props} />
      <Color label="Stroke color" name="stroke" {...props} /><NumberField label="Size" name="size" min={12} max={80} {...props} />
    </div>
    <Margins {...props} />
  </>
}
function ImageStyle(props) {
  return <><div className="field-grid"><NumberField label="Width" name="width" {...props} /><NumberField label="Height" name="height" {...props} /></div><Margins {...props} /></>
}
