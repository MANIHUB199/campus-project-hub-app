import React, { useState, useRef } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  Circle,
  CircleCheck,
  ExternalLink,
  FileText,
  Info,
  Link2,
  Trophy,
} from 'lucide-react'
import { tasksOf, progress } from './projects'
import { go, Meter, Category, nextIndex } from './shared'
function validLink(value) {
  try {
    const url = new URL(value)
    return ['http:', 'https:'].includes(url.protocol) && /^https?:\/\//i.test(value)
  } catch {
    return false
  }
}

export function Workspace({ project: p, record, update, showBrief, safe }) {
  const { selected, tasks } = record
  const all = tasksOf(p)
  const { complete } = progress(p, record)
  const [title, instructions, proof] = all[selected]
  const task = tasks[selected] || { note: '', link: '', done: false }
  const [error, setError] = useState('')
  const link = task.link.trim()
  const badLink = link && !validLink(link)
  const next = all.map((_, i) => (selected + i + 1) % all.length).find((i) => !tasks[i]?.done)
  const [expanded, setExpanded] = useState(false)
  const first = nextIndex(p, record)
  let offset = 0
  const taskPanel = useRef(null)
  const pick = (i) => {
    update({ selected: i })
    setExpanded(false)
    setError('')
    if (window.matchMedia('(max-width:900px)').matches) {
      requestAnimationFrame(() => taskPanel.current?.scrollIntoView({ block: 'start' }))
    }
  }
  function edit(patch) {
    setError('')
    update({ tasks: { ...tasks, [selected]: { ...task, ...patch } } })
  }
  function finish() {
    if (badLink) return setError('Enter a full link starting with https:// or http://.')
    if (!task.note.trim() && !link)
      return setError('Add a work note or proof link before marking this task complete.')
    edit({ done: true })
    if (progress(p, record).done === all.length - 1) window.scrollTo(0, 0)
  }
  return (
    <div className="wrap page workPage">
      <div className="workspaceBar row">
        <a href="#/my" className="textAction">
          <ArrowLeft size={17} />
          My Projects
        </a>
        <button className="textAction" onClick={showBrief}>
          <Info size={17} />
          Project brief
        </button>
      </div>
      <div className="workHeading">
        <div>
          <Category p={p} />
          <h1>{p.title}</h1>
          {p.local && <p>Saved on this device only</p>}
        </div>
        <Meter project={p} record={record} />
      </div>
      {complete && (
        <div className="success" role="status">
          <Trophy />
          <div>
            <h3>Project complete!</h3>All {all.length} tasks are done. You can review your evidence here
            anytime.
          </div>
        </div>
      )}
      <div className="workspace">
        <section className="panel milestones">
          <h2>Milestones</h2>
          <button
            className="collapse row"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            Milestones
            <ChevronDown size={20} />
          </button>

          <div className={expanded ? 'steps open' : 'steps'}>
            {p.milestones.map((m, i) => {
              const start = offset
              offset += m.tasks.length
              return (
                <div
                  className={
                    'milestone ' +
                    (m.tasks.every((_, j) => tasks[start + j]?.done)
                      ? 'achieved'
                      : m.tasks.some((_, j) => start + j === selected)
                        ? 'activeStep'
                        : '')
                  }
                  key={m.name}
                >
                  <h3>
                    <span>
                      {m.tasks.every((_, j) => tasks[start + j]?.done) ? <Check size={15} /> : i + 1}
                    </span>
                    {m.name}
                  </h3>
                  {m.tasks.map(([text], j) => {
                    const n = start + j
                    const Icon = tasks[n]?.done ? CheckCircle2 : Circle
                    return (
                      <button
                        key={text}
                        className={tasks[n]?.done ? 'done' : ''}
                        aria-current={n === selected ? 'step' : undefined}
                        onClick={() => pick(n)}
                      >
                        <Icon size={17} />
                        <span>{text}</span>
                        {selected === n && <ChevronRight size={16} />}
                      </button>
                    )
                  })}
                </div>
              )
            })}
          </div>
          {first >= 0 && (
            <button className="nextUp" onClick={() => pick(first)}>
              <strong>Next unfinished task</strong>
              {all[first][0]} <ArrowRight size={14} />
            </button>
          )}
        </section>
        <section className="panel task" ref={taskPanel} key={selected}>
          <div className="row taskMeta">
            <span>
              Task {selected + 1} of {all.length}
            </span>
            {task.done ? (
              <span className="doneFlag">
                <CircleCheck size={16} />
                Completed
              </span>
            ) : (
              <span className="pending">In progress</span>
            )}
          </div>
          <h2>{title}</h2>
          <p>{instructions}</p>
          <div className="notice">
            <FileText size={18} />
            <div>
              <strong>What to share</strong>
              {proof}
            </div>
          </div>
          <div className="evidenceBox">
            <div className="row evidence">
              <h3>Your evidence</h3>
              {safe && (task.note || task.link) && (
                <span>
                  <Check size={16} />
                  Saved locally
                </span>
              )}
            </div>
            <label>
              Work note
              <textarea
                placeholder="Describe what you did or what you found..."
                rows={3}
                readOnly={task.done}
                value={task.note}
                onChange={(e) => edit({ note: e.target.value })}
              />
            </label>
            <div className="row">
              <label htmlFor="proof">Proof link</label>
              {link && !badLink && (
                <a href={link} target="_blank" rel="noopener noreferrer" className="textAction">
                  Open link
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
            <div className="linkInput">
              <Link2 size={18} />
              <input
                id="proof"
                type="url"
                placeholder="https://..."
                readOnly={task.done}
                value={task.link}
                onChange={(e) => edit({ link: e.target.value })}
              />
            </div>
            {error ? (
              <div role="alert" className="error">
                {error}
              </div>
            ) : (
              !task.done && <small>Add a work note, a proof link, or both.</small>
            )}
            {task.done && (
              <div className="mobileProgress" role="status">
                Task completed · {progress(p, record).percent}% of project done
              </div>
            )}
          </div>
          <div className="taskActions">
            {task.done ? (
              <>
                <button className="secondary" onClick={() => edit({ done: false })}>
                  Reopen task
                </button>
                {complete ? (
                  <button className="primary" onClick={() => go('my')}>
                    My projects
                    <ArrowRight size={17} />
                  </button>
                ) : (
                  <button className="primary" onClick={() => pick(next)}>
                    Next task
                    <ArrowRight size={17} />
                  </button>
                )}
              </>
            ) : (
              <button className="primary" onClick={finish}>
                <Check size={18} />
                Mark complete
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
