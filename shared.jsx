import React, { useEffect, useState, useRef } from 'react'
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Plus,
  Clock3,
  ChartNoAxesColumnIncreasing,
  Bookmark,
  Check,
} from 'lucide-react'
import { levels, roles, defaults, categories } from './catalog'
import { progress, tasksOf } from './projects'
import { SymbolIcon } from './illustration'
export function go(path) {
  location.hash = '/' + path
}

export function Modal({ title, children, close, wide = false, panel = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    node.showModal()
    return () => node.close()
  }, [])
  return (
    <dialog
      ref={ref}
      className={panel ? 'drawer' : wide ? 'wide' : ''}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="modalBody">
        <button className="dismiss square" aria-label="Close dialog" onClick={close}>
          <X size={19} />
        </button>
        {children}
      </div>
    </dialog>
  )
}

export function Profile({ name, save, close }) {
  const [value, setValue] = useState(name)
  return (
    <Modal title="Local profile" close={close}>
      <div className="pad">
        <h2>Local profile</h2>
        <p>Choose your display name on this browser.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (value.trim()) save(value.trim())
          }}
        >
          <label>
            Display name
            <input value={value} maxLength={22} required onChange={(e) => setValue(e.target.value)} />
          </label>
          <button type="submit" className="primary" disabled={!value.trim()}>
            Save name
          </button>
        </form>
      </div>
    </Modal>
  )
}
export function Help({ close }) {
  return (
    <Modal title="How it works" close={close}>
      <div className="pad">
        <h2>How it works</h2>
        <h3>1. Choose a project</h3>
        <p>
          Open All Projects and filter by category, difficulty or contribution. Use the bookmark to save
          an idea in My Projects. Review what you need, then choose Start project.
        </p>
        <h3>2. Document your work</h3>
        <p>
          Open a task and write a note or paste a proof link. Mark it complete when you’re ready. You can
          reopen a task to change its evidence.
        </p>
        <h3>3. Pick up where you left off</h3>
        <p>My Projects remembers your last open task. Complete all tasks to finish a project.</p>
        <h3>4. Add your own idea</h3>
        <p>
          Choose Add a Project on All Projects. Preview the idea, then save it to this device. You can
          edit it under My Projects → My submissions.
        </p>
        <div className="notice">
          Your work stays in this browser at this address. Clearing site data will remove it. Keep copies
          of important work.
        </div>
      </div>
    </Modal>
  )
}

export function Meter({ project, record }) {
  const { done, total, percent, complete } = progress(project, record)
  return (
    <div className={'meter ' + (complete ? 'complete' : '')}>
      <div className="row">
        <span>
          {done} of {total} tasks
        </span>
        <b>{percent}%</b>
      </div>
      <progress max={total} value={done} aria-label={project.title + ' progress'} />
    </div>
  )
}
function SelectBox({ label, options, value, change, placeholder }) {
  return (
    <label className="selectBox">
      {label}
      <select value={value} onChange={(e) => change(e.target.value)}>
        <option value="">{placeholder}</option>
        {options.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
    </label>
  )
}

export function FilterPanel({ filters, apply, close }) {
  const [next, setNext] = useState(filters)
  const select = (key, label, options, placeholder) => (
    <SelectBox
      label={label}
      options={options}
      value={next[key]}
      change={(value) => setNext({ ...next, [key]: value })}
      placeholder={placeholder}
    />
  )
  return (
    <Modal close={close} title="Project filters">
      <div className="pad">
        <h2>Project filters</h2>
        {select('category', 'Category', categories, 'All categories')}
        {select('level', 'Difficulty', levels, 'All difficulties')}
        {select('role', 'Contribution type', roles, 'All contributions')}
        {select('time', 'Estimated time', ['Up to 8 hours', '9–18 hours', '19+ hours'], 'Any time')}
        {select(
          'source',
          'Collection',
          ['Catalog ideas', 'Saved ideas', 'Submitted on this device'],
          'All ideas',
        )}
        <div className="row filterActions">
          <button
            className="textAction"
            onClick={() => setNext({ ...defaults, sort: filters.sort, query: filters.query })}
          >
            Reset filters
          </button>
          <button className="primary" onClick={() => apply(next)}>
            Apply filters
          </button>
        </div>
      </div>
    </Modal>
  )
}
export function PageLinks({ current, total, goPage }) {
  if (total < 2) return null
  const visible = Array.from({ length: total }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === total || Math.abs(n - current) <= 1,
  )
  return (
    <div aria-label="Idea pages" role="navigation" className="pagination">
      <button aria-label="Previous page" disabled={current === 1} onClick={() => goPage(current - 1)}>
        <ChevronLeft size={18} />
      </button>
      {visible.map((n, i) => (
        <React.Fragment key={n}>
          {visible[i - 1] < n - 1 && <span>…</span>}
          <button
            aria-label={'Page ' + n}
            aria-current={n === current ? 'page' : undefined}
            onClick={() => goPage(n)}
          >
            {n}
          </button>
        </React.Fragment>
      ))}
      <button aria-label="Next page" disabled={current === total} onClick={() => goPage(current + 1)}>
        <ChevronRight size={18} />
      </button>
    </div>
  )
}
export function AddButton({ add }) {
  return (
    <button className="primary add" onClick={add}>
      <Plus size={19} />
      Add a Project
    </button>
  )
}
export const nextIndex = (p, r) => tasksOf(p).findIndex((_, i) => !r?.tasks[i]?.done)
export function Meta({ p }) {
  return (
    <div className="meta">
      <span>
        <ChartNoAxesColumnIncreasing size={16} />
        {p.level}
      </span>
      <span>
        <Clock3 size={15} />
        {p.hours} hrs
      </span>
    </div>
  )
}
export function Category({ p }) {
  return (
    <span className="catLabel">
      <SymbolIcon category={p.category} size={17} />
      {p.category}
    </span>
  )
}
export function Mark({ p, saved, toggle }) {
  const marked = saved.includes(p.id)
  return (
    <button
      type="button"
      className="square mark"
      aria-label={'Bookmark ' + p.title}
      aria-pressed={marked}
      title={marked ? 'Remove bookmark' : 'Save idea'}
      onClick={() => toggle(p.id)}
    >
      <Bookmark size={18} fill={marked ? 'currentColor' : 'none'} />
    </button>
  )
}
export function Launch({ p, records, enter }) {
  const r = records[p.id]
  return (
    <button className="primary launch" onClick={() => enter(p)}>
      {!r ? 'Start project' : progress(p, r).complete ? 'Review project' : 'Resume'}
      <ArrowRight size={17} />
    </button>
  )
}
