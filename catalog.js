import group0 from './ideas/web-apps.json' with { type: 'json' }
import group1 from './ideas/mobile-apps.json' with { type: 'json' }
import group2 from './ideas/ai-ml.json' with { type: 'json' }
import group3 from './ideas/data-analytics.json' with { type: 'json' }
import group4 from './ideas/ui-ux.json' with { type: 'json' }
import group5 from './ideas/iot.json' with { type: 'json' }
import group6 from './ideas/developer-tools.json' with { type: 'json' }
import group7 from './ideas/games.json' with { type: 'json' }
import group8 from './ideas/cloud-devops.json' with { type: 'json' }
import group9 from './ideas/accessibility.json' with { type: 'json' }
import group10 from './ideas/sustainability.json' with { type: 'json' }
import group11 from './ideas/social-impact.json' with { type: 'json' }
import group12 from './ideas/campus-life.json' with { type: 'json' }
export const categories = [
  'Web Apps',
  'Mobile Apps',
  'AI/ML',
  'Data Analytics',
  'UI/UX',
  'IoT',
  'Developer Tools',
  'Games',
  'Cloud & DevOps',
  'Accessibility',
  'Sustainability',
  'Social Impact',
  'Campus Life',
]
export const levels = ['Beginner', 'Intermediate', 'Advanced']
export const roles = ['Coding', 'Design', 'Research', 'Testing']
const groups = [
  group0,
  group1,
  group2,
  group3,
  group4,
  group5,
  group6,
  group7,
  group8,
  group9,
  group10,
  group11,
  group12,
]
export const normalize = (value) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
export function asProject(idea) {
  const { steps, problem, outcome, skills, title, category } = idea
  const focus = skills.join(' ')
  const types = roles.filter((role, i) =>
    [
      /react|python|node|script|html|css|program|cod(e|ing)|algorithm|sql|swift|kotlin|flutter|apis?|java|docker|developer|arduino|svg|canvas|scripting|engineer|sensing|mqtt|esp32|event processing|optimization|geometry|load cells|library|playwright|godot|microcontroller|vision|nlp|\bml\b|simulation|ast |cli|websocket|sqlite|opencv|shell|framework|vite|c\+\+/i,
      /design|interact|visual|drawing|wirefram|illustrat|figma|ux|typograph|photo|styling|art|mapping|layout|prototyp|audio|sound|animation|cartograph|color|brand|architect|ergonomic|print/i,
      /research|survey|interview|analysis|study|investigat|observ|field|editor|writing|theory|statistic|data|test|report|modeling|logistic|planning|document|evaluat|experiment|horticulture|botany|bookkeeping|regression/i,
      /test|qa|audit|evaluat|check|review|verification|debug/i,
    ][i].test(focus),
  )
  const milestones = steps.map((step, i) => ({
    name: ['Plan', 'Create', 'Validate'][i],
    tasks: [
      [
        step.replace(/\.$/, ''),
        [
          'Start with this problem — ' +
            problem +
            ' Use a small example to decide what the first version should cover.',
          'Work toward this outcome — ' +
            outcome +
            ' Use your first milestone as a starting point and make one working example.',
          'Review the result against the original problem — ' +
            problem +
            ' Document one improvement or explain why the current result meets the need.',
        ][i],
        [
          'Attach your initial notes or link a sketch, sample or plan.',
          'Describe what you made or link the first version.',
          'Share the final deliverable and your observations.',
        ][i],
      ],
    ],
  }))
  return {
    ...idea,
    types,
    milestones,
    index: normalize([title, problem, outcome, category, ...skills, ...steps].join(' ')),
  }
}
// Mix categories on each page while keeping IDs independent of the display order.
const order = [12, 0, 2, 3, 1, 10, 6, 7, 4, 5, 9, 11, 8]
export const seeds = Array.from({ length: 25 }, (_, index) =>
  order.map((i) =>
    asProject({ ...groups[i].ideas[index], sequence: index, category: groups[i].category }),
  ),
).flat()
export const sources = groups
export const submissionKey = 'campus-project-hub.submissions.v1'
export const defaults = {
  query: '',
  category: '',
  level: '',
  role: '',
  source: '',
  time: '',
  sort: 'Featured',
  page: 1,
}
export function results(items, f, saved) {
  const words = normalize(f.query).split(' ').filter(Boolean)
  const list = items.filter(
    (p) =>
      (!f.category || p.category === f.category) &&
      (!f.level || p.level === f.level) &&
      (!f.role || p.types.includes(f.role)) &&
      (!f.source ||
        (f.source === 'Saved ideas'
          ? saved.includes(p.id)
          : f.source === 'Submitted on this device'
            ? p.local
            : !p.local)) &&
      (!f.time ||
        (f.time === 'Up to 8 hours'
          ? p.hours <= 8
          : f.time === '9–18 hours'
            ? p.hours > 8 && p.hours <= 18
            : p.hours > 18)) &&
      words.every((word) => (' ' + p.index).includes(' ' + word)),
  )
  const cmp = {
    'Title A–Z': (a, b) => a.title.localeCompare(b.title),
    'Title Z–A': (a, b) => b.title.localeCompare(a.title),
    'Shortest first': (a, b) => a.hours - b.hours,
    'Longest first': (a, b) => b.hours - a.hours,
    'Easiest first': (a, b) => levels.indexOf(a.level) - levels.indexOf(b.level),
  }
  return cmp[f.sort] ? list.sort(cmp[f.sort]) : list
}

function similarity(left, right, size) {
  const pieces = (value) => {
    const clean = normalize(value)
    if (size === 1) return new Set(clean.split(' ').filter((w) => w.length > 2))
    return new Set(
      Array.from({ length: Math.max(0, clean.length - size + 1) }, (_, i) => clean.slice(i, i + size)),
    )
  }
  const a = pieces(left),
    b = pieces(right)
  return (2 * [...a].filter((token) => b.has(token)).length) / Math.max(1, a.size + b.size)
}
export function related(draft, items) {
  const title = normalize(draft.title)
  if (!title && !draft.problem.trim()) return []
  return items
    .filter(
      (p) =>
        p.id !== draft.id &&
        (title === normalize(p.title) ||
          (title.length > 5 && similarity(title, p.title, 2) > 0.68) ||
          (draft.problem.length > 14 && similarity(draft.problem, p.problem, 1) > 0.68) ||
          (draft.outcome.length > 18 && similarity(draft.outcome, p.outcome, 1) > 0.7)),
    )
    .slice(0, 3)
}
