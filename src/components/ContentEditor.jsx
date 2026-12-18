import React from 'react'
import { Field, Toggle, Panel, MediaUpload } from './Fields'

export default function ContentEditor({ questions, changeCount, updateQuestion, thankYou, updateThankYou, page, setPage }) {
  return (
    <div className="editor-sections">
      <Panel title="Introduction page" description="Set the number of questions in your survey." open>
        <Field label="Number of survey pages" type="number" min={1} value={questions.length} onChange={changeCount} />
        <p className="hint">Each survey page contains one question.</p>
      </Panel>
      {questions.map((question, index) => (
        <QuestionEditor key={index} question={question} index={index} count={questions.length}
          update={changes => updateQuestion(index, changes)} setPage={setPage} active={page === index} />
      ))}
      <Panel title="Thank you page" description="The final screen after a survey is completed." open>
        <Toggle label="Enable thank you page" checked={thankYou.enabled} onChange={enabled => {
          updateThankYou({ enabled })
          if (!enabled && page === 'thanks') setPage(0)
        }} />
        {thankYou.enabled && <>
          <button className="text-button preview-link" onClick={() => setPage('thanks')}>View in preview →</button>
          <MediaUpload label="Upload media" allowLottie accept=".png,.jpg,.jpeg,.gif,.json" media={thankYou.media} onChange={media => updateThankYou({ media })} />
          <Field label="Title" value={thankYou.title} onChange={title => updateThankYou({ title })} />
          <Field label="Subtitle" type="textarea" value={thankYou.subtitle} onChange={subtitle => updateThankYou({ subtitle })} />
          <Field label="CTA button text" value={thankYou.buttonText} onChange={buttonText => updateThankYou({ buttonText })} />
          <Field label="Redirect" type="select" value={thankYou.redirect} options={[{ value: 'none', label: 'No redirect' }, { value: 'url', label: 'URL' }]} onChange={redirect => updateThankYou({ redirect })} />
          {thankYou.redirect === 'url' && <Field label="Destination URL" type="url" value={thankYou.url} placeholder="https://example.com" onChange={url => updateThankYou({ url })} />}
        </>}
      </Panel>
    </div>
  )
}

function QuestionEditor({ question, index, count, update, setPage, active }) {
  function changeOption(optionIndex, value) {
    update({ options: question.options.map((option, i) => i === optionIndex ? value : option) })
  }

  function deleteOption(optionIndex) {
    update({
      options: question.options.filter((_, i) => i !== optionIndex),
      logic: question.logic.filter(rule => rule.option !== optionIndex).map(rule => ({
        ...rule, option: rule.option > optionIndex ? rule.option - 1 : rule.option,
      })),
    })
  }

  function changeRule(ruleIndex, changes) {
    update({ logic: question.logic.map((rule, i) => i === ruleIndex ? { ...rule, ...changes } : rule) })
  }

  const destinations = [
    { value: 'next', label: 'Next question / finish' },
    ...Array.from({ length: count }, (_, i) => ({ value: String(i), label: 'Question ' + (i + 1) })).filter(item => Number(item.value) > index),
    { value: 'end', label: 'Finish survey' },
  ]

  return (
    <Panel title={'Question ' + (index + 1)} description={question.title || 'Untitled question'} open={active}>
      <button className="text-button preview-link" onClick={() => setPage(index)}>View in preview →</button>
      <Field label="Question title" value={question.title} onChange={title => { update({ title }); setPage(index) }} />
      <Field label="Subtitle" type="textarea" value={question.subtitle} onChange={subtitle => { update({ subtitle }); setPage(index) }} />
      <div className="option-editor">
        <div className="section-label"><strong>Options</strong><small>Minimum 2 options</small></div>
        {question.options.map((option, i) => (
          <div className="option-input" key={i}>
            <span className="option-number">{i + 1}</span>
            <input aria-label={'Option ' + (i + 1)} value={option} onChange={e => { changeOption(i, e.target.value); setPage(index) }} />
            <button title="Delete option" aria-label={'Delete option ' + (i + 1)} className="delete-button" disabled={question.options.length <= 2} onClick={() => { deleteOption(i); setPage(index) }}>×</button>
          </div>
        ))}
        <button className="add-button" onClick={() => { update({ options: [...question.options, 'Option ' + (question.options.length + 1)] }); setPage(index) }}>＋ Add option</button>
      </div>
      <Toggle label="Additional comments" description="Let respondents write a more detailed answer." checked={question.comments} onChange={comments => { update({ comments }); setPage(index) }} />
      <div className="logic-box">
        <div className="section-label"><strong>Conditional logic</strong><small>Optional</small></div>
        {question.logic.map((rule, i) => (
          <div className="logic-rule" key={i}>
            <Field label="If option is selected" type="select" value={String(rule.option)} options={question.options.map((option, n) => ({ value: String(n), label: option || 'Option ' + (n + 1) }))} onChange={value => changeRule(i, { option: Number(value) })} />
            <Field label="Go to" type="select" value={rule.target} options={destinations} onChange={target => changeRule(i, { target })} />
            <button className="text-button danger" onClick={() => update({ logic: question.logic.filter((_, n) => n !== i) })}>Remove condition</button>
          </div>
        ))}
        <button className="add-button" onClick={() => update({ logic: [...question.logic, { option: 0, target: 'next' }] })}>＋ Add condition</button>
      </div>
      <Field label="Submit button text" value={question.buttonText} onChange={buttonText => { update({ buttonText }); setPage(index) }} />
    </Panel>
  )
}
