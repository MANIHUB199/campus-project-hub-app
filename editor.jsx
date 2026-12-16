import React, { useRef, useState } from 'react'
import { ArrowRight, Check, Pencil, ArrowLeft } from 'lucide-react'
import { categories, levels, related } from './catalog'
import { SymbolIcon } from './illustration'

export function Details({ p }) {
  return (
    <>
      <div className="catLabel">
        <SymbolIcon category={p.category} />
        {p.category}
      </div>
      <h2>{p.title}</h2>
      <p>
        {p.level} · {p.hours} hours
      </p>
      {p.local && <p className="local">Submitted on this device</p>}
      <h3>Problem</h3>
      <p>{p.problem}</p>
      <h3>What you’ll build</h3>
      <p>{p.outcome}</p>
      <h3>Skills or roles</h3>
      <p>{p.skills.join(' · ')}</p>
      <h3>Milestones</h3>
      <ol>
        {p.steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
    </>
  )
}

const fresh = {
  title: '',
  problem: '',
  outcome: '',
  category: '',
  level: '',
  skills: '',
  hours: 8,
  first: '',
  second: '',
  third: '',
}
export function Editor({ current, ideas, save, close }) {
  const [draft, setDraft] = useState(() =>
    current
      ? {
          ...current,
          skills: current.skills.join(', '),
          first: current.steps[0],
          second: current.steps[1],
          third: current.steps[2],
        }
      : fresh,
  )
  const [stage, setStage] = useState(0)
  const preview = stage === 2
  const [error, setError] = useState('')
  const scroll = useRef()
  const matches = related(draft, ideas)
  const clean = {
    id: current?.id,
    title: draft.title.trim(),
    problem: draft.problem.trim(),
    outcome: draft.outcome.trim(),
    category: draft.category,
    level: draft.level,
    hours: Number(draft.hours),
    skills: draft.skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    steps: [
      draft.first.trim(),
      draft.second.trim() || 'Build a first version of ' + draft.title.trim() + '.',
      draft.third.trim() || 'Test the outcome with a peer and record one improvement.',
    ],
  }
  const bind = (key) => ({
    name: key,
    required: true,
    value: draft[key],
    onChange: (e) => {
      setError('')
      setDraft({ ...draft, [key]: e.target.value })
    },
  })
  function switchView(value) {
    setStage(value)
    setError('')
    scroll.current.scrollTop = 0
  }
  function submit(event) {
    event.preventDefault()
    if (preview) {
      try {
        save(clean)
      } catch {
        setError('Could not save on this device. Check browser storage and try again.')
      }
      return
    }
    const missing = (stage === 0 ? ['title', 'problem', 'outcome'] : ['skills', 'first']).find(
      (key) => !draft[key].trim() || (key === 'skills' && !clean.skills.length),
    )
    if (missing) {
      setError('Fill in each required field with more than spaces or separators.')
      event.currentTarget.elements[missing].focus()
      return
    }
    switchView(stage + 1)
  }
  return (
    <form className="editor" onSubmit={submit}>
      <div className="editHead">
        <h2 aria-live="polite">
          {preview ? 'Preview project idea' : current ? 'Edit project' : 'Add a Project'}
        </h2>
        <p>Saved on this device only. Other students can’t see your idea.</p>
        <div className="stepFlow">
          {['The idea', 'Project plan', 'Preview'].map((label, i) => (
            <span
              key={label}
              aria-current={stage === i ? 'step' : undefined}
              className={stage >= i ? 'current' : ''}
            >
              {i + 1}. {label}
            </span>
          ))}
        </div>
      </div>
      <div className="editContent" ref={scroll}>
        {preview ? (
          <Details p={clean} />
        ) : (
          <>
            {stage === 0 ? (
              <>
                <details className="example">
                  <summary>See example submissions</summary>
                  <p>
                    <b>Booth Power Planner</b> · Web Apps · Intermediate · 12 hours
                  </p>
                  <p>
                    Fair organizers lose track of which booths need sockets. Build a floor plan that
                    pairs each request with an available outlet.
                  </p>
                  <p>
                    Skills include React and layout design. Start by mapping the outlet locations on one
                    floor.
                  </p>
                  <p>
                    <b>Costume Care Cards</b> · Campus Life · Beginner · 6 hours
                  </p>
                  <p>
                    Borrowers forget special care instructions. Make printable tags with fabric symbols
                    and return notes.
                  </p>
                  <p>
                    Skills include illustration and copywriting. Start by documenting care labels for
                    five costumes.
                  </p>
                </details>
                <label>
                  Project title
                  <input
                    {...bind('title')}
                    maxLength={72}
                    placeholder="Give your idea a memorable name"
                  />
                </label>
                <label>
                  Problem
                  <textarea
                    {...bind('problem')}
                    rows="2"
                    maxLength={380}
                    placeholder="Who faces this problem, and when?"
                  />
                </label>
                <label>
                  Proposed outcome
                  <textarea
                    {...bind('outcome')}
                    rows="2"
                    maxLength={550}
                    placeholder="Describe a tangible result someone could try or use."
                  />
                </label>
              </>
            ) : (
              <>
                <div className="pair">
                  <label>
                    Category
                    <select {...bind('category')}>
                      <option value="">Select category</option>
                      {categories.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Difficulty
                    <select {...bind('level')}>
                      <option value="">Select level</option>
                      {levels.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="pair skills">
                  <label>
                    Skills or roles needed
                    <input
                      {...bind('skills')}
                      maxLength={160}
                      placeholder="e.g. Python, user research"
                    />
                  </label>
                  <label>
                    Estimated hours
                    <input {...bind('hours')} type="number" min="1" max="9999" />
                  </label>
                </div>
                <label>
                  First milestone
                  <input {...bind('first')} maxLength={160} placeholder="Start with a concrete action" />
                </label>
                <details>
                  <summary>Customize the last two milestones (optional)</summary>
                  <label>
                    Second milestone
                    <input
                      {...bind('second')}
                      required={false}
                      maxLength={160}
                      placeholder={clean.steps[1]}
                    />
                  </label>
                  <label>
                    Third milestone
                    <input
                      {...bind('third')}
                      required={false}
                      maxLength={160}
                      placeholder={clean.steps[2]}
                    />
                  </label>
                </details>
              </>
            )}
          </>
        )}
        {stage !== 1 && matches.length > 0 && (
          <div className="warning" role="status">
            <strong>Similar ideas found</strong>
            {matches.map((p) => (
              <p key={p.id}>
                {p.title} — {p.problem}
              </p>
            ))}
            <p>If your approach is different, you can still save this idea.</p>
          </div>
        )}
      </div>
      {error && (
        <div className="formError" role="alert">
          {error}
        </div>
      )}
      <div className="modalBar row">
        <button type="button" className="textAction" onClick={stage > 0 ? () => switchView(0) : close}>
          {preview ? (
            <>
              <Pencil size={16} />
              Edit idea
            </>
          ) : stage === 1 ? (
            <>
              <ArrowLeft size={16} />
              Back
            </>
          ) : (
            'Cancel'
          )}
        </button>
        <button className="primary" type="submit">
          {preview ? (
            <>
              <Check size={17} />
              {current ? 'Save changes' : 'Save on this device'}
            </>
          ) : (
            <>
              {stage === 0 ? 'Continue' : 'Preview idea'}
              <ArrowRight size={17} />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
