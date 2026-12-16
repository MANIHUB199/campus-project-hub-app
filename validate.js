import assert from 'node:assert/strict'
import { categories, seeds, levels, normalize, sources, results, defaults, related } from './catalog.js'
assert.equal(categories.length, 13)
assert.equal(new Set(categories).size, 13)
assert.equal(sources.length, 13)
assert.equal(seeds.length, 325)
for (const category of categories) {
  const set = seeds.filter((p) => p.category === category)
  assert.equal(sources.find((s) => s.category === category)?.ideas.length, 25)
  assert.equal(set.length, 25)
  assert.equal(new Set(set.map((p) => p.level)).size, 3)
}
const ids = new Set(),
  titles = new Set(),
  problems = new Set(),
  outcomes = new Set(),
  steps = new Set()
function check(set, value) {
  assert.ok(typeof value === 'string' && normalize(value).length > 0)
  assert(!set.has(normalize(value)), 'Duplicate: ' + value)
  set.add(normalize(value))
}
for (const p of seeds) {
  check(ids, p.id)
  check(titles, p.title)
  check(problems, p.problem)
  check(outcomes, p.outcome)
  assert.ok(categories.includes(p.category) && levels.includes(p.level), p.title)
  assert.ok(Number.isInteger(p.hours) && p.hours > 0)
  assert.ok(p.types.length > 0, p.title + ' has no linked contribution type')
  assert.ok(p.skills.length >= 2 && p.skills.every((s) => s.trim()))
  assert.equal(p.steps.length, 3)
  p.steps.forEach((step) => check(steps, step))
  assert.ok(p.milestones.every((m) => m.tasks[0].every(Boolean)))
}
assert.equal(results(seeds, { ...defaults, category: 'AI/ML' }, []).length, 25)
assert.deepEqual(
  results(seeds, { ...defaults, query: '  sKeTch   SEARCH ' }, []).map((p) => p.title),
  ['Sketch Search'],
)
assert.ok(related({ title: 'Split Shelff', problem: '', outcome: '' }, seeds).length)
console.log(
  'Validated 325 unique IDs, titles, problems and deliverables, 13 categories × 25 ideas, all required fields, three difficulties per category and 975 distinct milestones.',
)
