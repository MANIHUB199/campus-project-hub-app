import React, { useState, useEffect, useRef, useMemo } from 'react'
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  FolderOpen,
  LayoutGrid,
  List,
  Pencil,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react'
import { seeds, defaults, results, categories } from './catalog'
import { progress, tasksOf } from './projects'
import { Illustration } from './illustration'
import {
  Modal,
  PageLinks,
  FilterPanel,
  AddButton,
  Meta,
  Category,
  Mark,
  Launch,
  Meter,
  nextIndex,
} from './shared'

export function Preview({ p, close, ...props }) {
  return (
    <Modal title="Quick Preview" close={close} panel>
      <div className="drawerTitle">
        <Eye size={19} /> Quick Preview
      </div>
      <div className="drawerBody">
        {!props.returnToIdeas && <Illustration p={p} />}
        <div className="drawerCopy">
          <ProjectInfo p={p} {...props} />
        </div>
      </div>
      <div className="modalBar row">
        {props.returnToIdeas ? (
          <button className="textAction" onClick={close}>
            <ArrowLeft size={16} />
            Back
          </button>
        ) : (
          <a className="textAction" href={'#/project/' + p.id}>
            Full details
            <ArrowUpRight size={16} />
          </a>
        )}
        <Launch {...props} p={p} />
      </div>
    </Modal>
  )
}
function ProjectInfo({ p, full = false, ...props }) {
  const r = props.records[p.id],
    index = nextIndex(p, r)
  const Title = full ? 'h1' : 'h2'
  return (
    <>
      <div className="row">
        <Category p={p} />
        <Mark p={p} {...props} />
      </div>
      <Title>{p.title}</Title>
      <Meta p={p} />
      {p.local && (
        <div className="local row">
          <span>Saved on this device only</span>
          {!props.returnToIdeas && (
            <button className="textAction" onClick={() => props.edit(p)}>
              <Pencil size={14} />
              Edit
            </button>
          )}
        </div>
      )}
      {r && <Meter project={p} record={r} />}
      <p className="problem">{p.problem}</p>
      <h3>What you’ll build</h3>
      <p>{p.outcome}</p>
      <h3>How you can contribute</h3>
      <p className="contribute">
        {
          p.steps[
            props.chosenRole === 'Testing' ? 2 : props.chosenRole === 'Research' && index !== 0 ? 0 : 1
          ]
        }
      </p>
      <div className="skillTags">
        {p.skills.map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>
      {index >= 0 ? (
        <div className="firstTask">
          <h3>{r ? 'Next unfinished task' : 'Start with this task'}</h3>
          <p>{tasksOf(p)[index][0]}</p>
        </div>
      ) : (
        <div className="firstTask">All tasks complete</div>
      )}
    </>
  )
}
export function Detail({ p, ...props }) {
  return (
    <div className="wrap page">
      <a className="textAction back" href="#/all">
        <ArrowLeft size={16} />
        All Projects
      </a>
      <div className="detailLayout">
        <section className="panel detailCopy">
          <ProjectInfo p={p} full {...props} />
        </section>
        <div className="panel detailSide">
          <Illustration p={p} />
          <div>
            <h2>Project milestones</h2>
            <ol>
              {p.steps.map((s, i) => (
                <li key={i}>
                  <b>{i + 1}</b>
                  {s}
                </li>
              ))}
            </ol>
            <Launch p={p} {...props} />
          </div>
        </div>
      </div>
    </div>
  )
}

function Cards({ items, mode = 'grid', ...props }) {
  return (
    <div className={'cards ' + mode}>
      {items.map((p) => {
        const r = props.records[p.id],
          state = r ? (progress(p, r).complete ? 'Review' : 'Resume') : 'Start project'
        return (
          <article key={p.id} className={'projectCard tint' + (categories.indexOf(p.category) % 4)}>
            <div className="cardTop">
              <Category p={p} />
              <Mark p={p} {...props} />
            </div>
            <div className="cardText">
              <h3>
                <a href={'#/project/' + p.id}>{p.title}</a>
              </h3>
              <p>{p.problem}</p>
              {p.local && (
                <div className="row local">
                  <span>Submitted on this device</span>
                  <button className="textAction" onClick={() => props.edit(p)}>
                    Edit
                  </button>
                </div>
              )}
            </div>
            <div className="cardMeta">{r ? <Meter project={p} record={r} /> : <Meta p={p} />}</div>
            <div className="cardActions row">
              <button
                className="previewLink"
                aria-label={'Quick Preview ' + p.title}
                onClick={() => props.preview(p)}
              >
                <Eye size={16} />
                Quick Preview
              </button>
              <button
                className="textAction"
                aria-label={state + ' ' + p.title}
                onClick={() => props.enter(p)}
              >
                {state}
                <ArrowRight size={15} />
              </button>
            </div>
          </article>
        )
      })}
    </div>
  )
}
function Featured({ items, preview }) {
  const [start, setStart] = useState(0)
  const featured = Array.from(
    { length: Math.min(3, items.length) },
    (_, i) => items[(i + start) % items.length],
  )
  return (
    <section className="featured">
      <div className="row">
        <h2>
          <Sparkles size={20} />
          Featured projects
        </h2>
        {items.length > 3 && (
          <div className="row">
            <button
              className="square"
              aria-label="Previous featured projects"
              onClick={() => setStart((start + items.length - 3) % items.length)}
            >
              <ChevronLeft size={17} />
            </button>
            <button
              className="square"
              aria-label="Next featured projects"
              onClick={() => setStart((start + 3) % items.length)}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        )}
      </div>
      <div className="featureRow">
        {featured.map((p, i) => (
          <button key={p.id} className={'feature feature' + i} onClick={() => preview(p)}>
            <div>
              <Category p={p} />
              <h3>{p.title}</h3>
              <span className="featureLink">
                Preview
                <ArrowUpRight size={15} />
              </span>
            </div>
            <Illustration p={p} />
          </button>
        ))}
      </div>
    </section>
  )
}
const facets = ['category', 'role', 'level', 'time', 'source']
export function Catalog({ ideas, filters: f, setFilters, mode, setMode, ...props }) {
  const [dialog, setDialog] = useState('')
  const search = useRef(),
    bar = useRef(),
    resultTitle = useRef()
  const update = (patch) => setFilters({ ...f, page: 1, ...patch })
  const list = useMemo(() => results(ideas, f, props.saved), [ideas, f, props.saved])
  const counts = useMemo(() => {
    const pool = results(ideas, { ...f, category: '' }, props.saved)
    const sums = { '': pool.length }
    for (const p of pool) sums[p.category] = (sums[p.category] || 0) + 1
    return sums
  }, [ideas, f, props.saved])
  const max = Math.ceil(list.length / 12),
    page = Math.min(max || 1, f.page)
  const items = list.slice((page - 1) * 12, page * 12)
  const enabled = facets.filter((k) => f[k])
  const showFeatures = !f.query.trim() && !enabled.length && page === 1 && f.sort === 'Featured'
  useEffect(() => {
    const slash = (e) => {
      if (
        e.key === '/' &&
        !document.querySelector('dialog') &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)
      ) {
        e.preventDefault()
        search.current?.focus()
      }
    }
    window.addEventListener('keydown', slash)
    return () => window.removeEventListener('keydown', slash)
  }, [])
  useEffect(() => {
    bar.current
      .querySelector('[aria-pressed=true]')
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [f.category])
  const choosePage = (n) => {
    update({ page: n })
    requestAnimationFrame(() => {
      resultTitle.current?.focus({ preventScroll: true })
      resultTitle.current?.scrollIntoView({ block: 'start' })
    })
  }
  return (
    <div className="wrap page catalog">
      <div className="pageTitle row">
        <h1>All Projects</h1>
        <AddButton add={props.add} />
      </div>
      <div className="toolRow">
        <div className="search">
          <Search size={21} />
          <input
            ref={search}
            type="search"
            aria-label="Search projects"
            placeholder="Search projects and skills..."
            value={f.query}
            onChange={(e) => update({ query: e.target.value })}
          />
          {!f.query && <kbd>/</kbd>}
        </div>
        <button className="secondary filtersButton" onClick={() => setDialog('filter')}>
          <SlidersHorizontal size={17} />
          Filters{enabled.length ? ' (' + enabled.length + ')' : ''}
        </button>
      </div>
      <div className="chipLine">
        <div className="categoryBar" ref={bar} aria-label="Categories">
          {['', ...categories].map((c) => (
            <button
              key={c}
              aria-pressed={f.category === c}
              onClick={() => update({ category: c === f.category ? '' : c })}
            >
              {c || 'All categories'} <span>{counts[c] || 0}</span>
            </button>
          ))}
        </div>
        <button
          className="square more"
          aria-label="Show all categories"
          onClick={() => setDialog('category')}
        >
          <ChevronDown size={17} />
        </button>
      </div>
      {(enabled.length > 0 || f.query) && (
        <div className="activeFilters">
          {enabled.map((key) => (
            <button key={key} aria-label={'Remove ' + f[key]} onClick={() => update({ [key]: '' })}>
              {f[key]}
              <X size={14} />
            </button>
          ))}
          <button className="textAction" onClick={() => setFilters(defaults)}>
            Clear filters
          </button>
        </div>
      )}
      {showFeatures && (
        <Featured
          items={[
            seeds[4],
            seeds[7],
            seeds[9],
            seeds[3],
            seeds[8],
            seeds[11],
            seeds[6],
            seeds[10],
            seeds[12],
          ]}
          preview={props.preview}
        />
      )}
      <div className="results row" ref={resultTitle} tabIndex="-1">
        <h2 aria-live="polite">
          {list.length} project {list.length === 1 ? 'idea' : 'ideas'}
        </h2>
        <div className="row">
          <label className="sort">
            <span>Sort by</span>
            <select
              aria-label="Sort ideas"
              value={f.sort}
              onChange={(e) => update({ sort: e.target.value })}
            >
              {[
                'Featured',
                'Title A–Z',
                'Title Z–A',
                'Shortest first',
                'Longest first',
                'Easiest first',
              ].map((sort) => (
                <option key={sort}>{sort}</option>
              ))}
            </select>
            <ChevronDown size={15} />
          </label>
          <div className="switch">
            {[LayoutGrid, List].map((Icon, i) => (
              <button
                className="square"
                key={i}
                aria-label={i ? 'List view' : 'Grid view'}
                aria-pressed={i ? mode === 'list' : mode === 'grid'}
                onClick={() => setMode(i ? 'list' : 'grid')}
              >
                <Icon size={17} />
              </button>
            ))}
          </div>
        </div>
      </div>
      {items.length ? (
        <Cards key={JSON.stringify(f) + mode} items={items} mode={mode} {...props} />
      ) : (
        <div className="empty">
          <Search />
          <h2>No matching ideas</h2>
          <p>Try another keyword or clear your filters.</p>
        </div>
      )}
      <PageLinks current={page} total={max} goPage={choosePage} />
      {dialog === 'filter' && (
        <FilterPanel
          filters={f}
          close={() => setDialog('')}
          apply={(v) => {
            update(v)
            setDialog('')
          }}
        />
      )}
      {dialog === 'category' && (
        <Modal title="All categories" close={() => setDialog('')}>
          <div className="pad">
            <h2>All categories</h2>
            <div className="allCategories">
              {['', ...categories].map((c) => (
                <button
                  key={c}
                  aria-pressed={c === f.category}
                  onClick={() => {
                    update({ category: c })
                    setDialog('')
                  }}
                >
                  {c || 'All categories'}
                  <b>{counts[c] || 0}</b>
                </button>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
export function MyProjects({ started, ideas, browse, tab, ...props }) {
  const [filter, setFilter] = useState(tab === 'saved' ? 'Saved ideas' : 'All')
  const items =
    filter === 'My submissions'
      ? ideas.filter((p) => p.local)
      : filter === 'Saved ideas'
        ? ideas.filter((p) => props.saved.includes(p.id))
        : started.filter(
            (p) =>
              filter === 'All' || (filter === 'Completed') === progress(p, props.records[p.id]).complete,
          )
  return (
    <div className="wrap page">
      <div className="pageTitle row">
        <h1>My Projects</h1>
        <AddButton add={props.add} />
      </div>
      <div className="tabs">
        {['All', 'In progress', 'Completed', 'Saved ideas', 'My submissions'].map((label) => (
          <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
            {label}
          </button>
        ))}
      </div>
      {items.length ? (
        <Cards mode="list" items={items} {...props} />
      ) : (
        <div className="empty">
          <FolderOpen />
          <h2>{filter === 'All' ? 'Your projects will appear here' : 'Nothing here yet'}</h2>
          <p>Explore ideas, save favorites, or start a project.</p>
          <button className="primary" onClick={() => browse()}>
            Browse projects
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  )
}
