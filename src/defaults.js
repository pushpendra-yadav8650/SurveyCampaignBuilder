// Initial state for the editor. Every question has at least two options.
export function makeQuestion(index) {
  return {
    title: 'Question ' + index,
    subtitle: 'Choose the option that works best for you.',
    options: ['Option 1', 'Option 2'],
    comments: false,
    logic: [],
    buttonText: 'Continue',
  }
}

export const initialQuestions = [
  {
    ...makeQuestion(1),
    title: 'How was your experience?',
    subtitle: 'We would love to hear your feedback.',
    options: ['Excellent', 'Good', 'Average', 'Poor'],
  },
  {
    ...makeQuestion(2),
    title: 'Would you recommend us?',
    subtitle: 'Select the answer that best describes your opinion.',
    options: ['Yes, definitely', 'Maybe', 'No'],
    buttonText: 'Submit feedback',
  },
]

export const initialThankYou = {
  enabled: true,
  title: 'Thank you!',
  subtitle: 'Your feedback helps us improve. We appreciate your time.',
  media: null,
  buttonText: 'Done',
  redirect: 'none',
  url: '',
}

const margins = { mt: 0, mb: 12, ml: 0, mr: 0 }
const radius = { tl: 10, tr: 10, bl: 10, br: 10 }
const typography = {
  font: 'Arial', size: 14, weight: '400', bold: false,
  italic: false, underline: false, align: 'left',
}

const option = {
  ...typography, border: '#dbe2ea', text: '#273449',
  bg: '#ffffff', borderWidth: 1,
}

const button = {
  ...typography, ...radius, ...margins, full: true,
  border: '#5b4de3', text: '#ffffff', bg: '#5b4de3',
  borderWidth: 1, size: 14, weight: '600', align: 'center',
  height: 46, width: 180,
}

export const initialStyles = {
  appearance: { bg: '#ffffff', tl: 16, tr: 16, bl: 16, br: 16, delay: 0, backdrop: '#17283f', opacity: 35 },
  title: { ...typography, ...margins, color: '#17253b', size: 22, weight: '700' },
  subtitle: { ...typography, ...margins, color: '#64748b', size: 13, mb: 20 },
  options: { ...radius, layout: 'radio', height: 46, bulletGap: 10, gap: 8 },
  selected: { ...option, border: '#5b4de3', text: '#5142d1', bg: '#f0eeff' },
  unselected: { ...option },
  comment: { ...option },
  cta: { ...button, mt: 10, mb: 0 },
  cross: { enabled: true, type: 'plain', color: '#64748b', fill: '#f1f5f9', stroke: '#cbd5e1', size: 24, mt: 0, mb: 10, ml: 0, mr: 0, icon: null },
  thanksTitle: { ...typography, ...margins, color: '#17253b', size: 24, weight: '700', align: 'center' },
  thanksSubtitle: { ...typography, ...margins, color: '#64748b', size: 14, align: 'center' },
  image: { width: 120, height: 120, mt: 0, mb: 16, ml: 0, mr: 0 },
  thanksButton: { ...button },
}
