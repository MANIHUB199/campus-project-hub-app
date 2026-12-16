import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Bookmark,
  ChevronDown,
  CircleHelp,
  Compass,
  FolderOpen,
  LayoutDashboard,
  Menu,
  X,
} from 'lucide-react'
import { defaults, seeds, asProject, submissionKey } from './catalog'
import { projects as legacy, progress } from './projects'
import { go, Modal, Profile, Help, nextIndex } from './shared'
import Dashboard from './dashboard'
import { Catalog, Preview, Detail, MyProjects } from './discovery'
import { Workspace } from './workspace'
import { Editor } from './editor'
import '@fontsource-variable/inter/index.css'
import '@fontsource-variable/plus-jakarta-sans/index.css'
import './style.css'
import './motion.css'

const Picker = React.lazy(() => import('./picker'))
const pages = [
  ['dashboard', 'Dashboard', LayoutDashboard],
  ['all', 'All Projects', Compass],
  ['my', 'My Projects', FolderOpen],
]
function Navigation({ page, name, menu, setMenu, setModal }) {
  const close = () => setMenu(false)
  const modal = (key) => {
    close()
    setModal(key)
  }
  return (
    <header className="top">
      <div className="wrap navInner">
        <a href="#/dashboard" className="brand" onClick={close}>
          <img src="/brand.svg" width="36" height="36" alt="" />
          Campus Project Hub
        </a>
        <nav aria-label="Main navigation" className={menu ? 'open' : ''}>
          {pages.map(([key, title, Icon]) => (
            <a
              key={key}
              onClick={close}
              href={'#/' + key}
              aria-current={page === key ? 'page' : undefined}
            >
              <Icon size={18} />
              {title}
            </a>
          ))}
          <button className="mobileHelp" onClick={() => modal('help')}>
            <CircleHelp size={18} />
            How it works
          </button>
          <button className="mobileHelp" onClick={() => modal('profile')}>
            <span className="avatar">{name[0].toUpperCase()}</span>
            {name}
          </button>
        </nav>
        <div className="navTools">
          <a
            className="square"
            aria-label="Saved ideas"
            href="#/my/saved"
            title="Saved ideas"
            onClick={close}
          >
            <Bookmark size={20} />
          </a>
          <button
            className="profile"
            aria-label="Edit local profile"
            title={name}
            onClick={() => modal('profile')}
          >
            <span className="avatar">{name[0].toUpperCase()}</span>
            <ChevronDown size={15} />
          </button>
          <button
            className="square menu"
            aria-expanded={menu}
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
const storageKey = 'campus-project-hub.v1'
const empty = { name: 'Student', records: {} }

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (saved && typeof saved.name === 'string' && saved.records) return saved
  } catch {
    /* The storage warning is shown on the first failed write. */
  }
  return empty
}

function useRoute() {
  const getPath = () => location.hash.slice(2)
  const [path, setPath] = useState(getPath)
  useEffect(() => {
    const change = () => {
      setPath(getPath())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  return path.split('/')
}

const archived = legacy.map((p) => ({
  ...p,
  category: 'Campus Life',
  problem: p.description,
  outcome: p.overview,
  steps: p.milestones.map((m) => m.tasks.map((t) => t[0]).join(' · ')),
  skills: p.types,
}))
function readSubmissions() {
  try {
    const rows = JSON.parse(localStorage.getItem(submissionKey))
    return Array.isArray(rows) ? rows : []
  } catch {
    return []
  }
}
function App() {
  const [data, setData] = useState(load)
  const [safe, setSafe] = useState(true)
  const [filters, setFilters] = useState(defaults)
  const [modal, setModal] = useState(null)
  const [menu, setMenu] = useState(false)
  const [route, id] = useRoute()
  useEffect(() => {
    const desktop = window.matchMedia('(min-width:901px)')
    const collapse = () => {
      if (desktop.matches) setMenu(false)
    }
    desktop.addEventListener('change', collapse)
    return () => desktop.removeEventListener('change', collapse)
  }, [])

  const [local, setLocal] = useState(readSubmissions)
  const { records, name, saved = [] } = data
  const ideas = React.useMemo(
    () => [...local.map((p) => asProject({ ...p, local: true })), ...seeds],
    [local],
  )
  // Only archived projects with existing records are resumed. They never enter discovery.
  const projects = [...ideas, ...archived]
  const started = projects
    .filter((p) => records[p.id])
    .sort((a, b) => records[b.id].updated - records[a.id].updated)
  const active = started.filter((p) => !progress(p, records[p.id]).complete)
  const project = route === 'my' ? started.find((p) => p.id === id) : null
  const detail = route === 'project' ? projects.find((p) => p.id === id) : null
  const [page, label] = pages.find(([key]) => key === route) || (detail ? pages[1] : pages[0])
  const [mode, setMode] = useState('grid')
  const heading =
    route === 'explore' ? 'Explore project ideas' : project?.title || detail?.title || label
  useEffect(() => {
    document.title = heading + ' | Campus Project Hub'
  }, [heading])
  useEffect(() => {
    setModal(null)
    setMenu(false)
  }, [route, id])
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data))
      setSafe(true)
    } catch {
      setSafe(false)
    }
  }, [data])
  useEffect(() => {
    const sync = (event) => {
      if (event.key === submissionKey || event.key === null) setLocal(readSubmissions())
      if (event.key === storageKey || event.key === null) setData(load())
    }
    const escape = (event) => {
      if (event.key === 'Escape') setMenu(false)
    }
    window.addEventListener('storage', sync)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('keydown', escape)
    }
  }, [])
  function update(p, patch) {
    setData((prev) => ({
      ...prev,
      records: {
        ...prev.records,
        [p.id]: {
          selected: 0,
          tasks: {},
          ...prev.records[p.id],
          ...patch,
          updated: Date.now(),
        },
      },
    }))
  }

  function enter(p, replacePreview = false) {
    const r = records[p.id]
    const first = nextIndex(p, r)
    update(p, r?.tasks[r.selected]?.done && first >= 0 ? { selected: first } : {})
    setModal(null)
    if (replacePreview) location.replace('#/my/' + p.id)
    else go('my/' + p.id)
  }
  const close = () => setModal(null)
  const browse = (patch = {}) => {
    setFilters({ ...defaults, ...patch })
    go('all')
  }
  const add = () => setModal({ editor: true })
  const edit = (p) => setModal({ editor: true, current: p })
  function save(idea) {
    const entry = { ...idea, id: idea.id || 'local-' + crypto.randomUUID() }
    const rows = [entry, ...local.filter((row) => row.id !== entry.id)]
    localStorage.setItem(submissionKey, JSON.stringify(rows))
    setLocal(rows)
    setFilters(defaults)
    close()
    go('project/' + entry.id)
  }
  const toggle = (key) =>
    setData({ ...data, saved: saved.includes(key) ? saved.filter((k) => k !== key) : [key, ...saved] })
  const preview = (p) => setModal({ id: p.id })
  const props = {
    chosenRole: page === 'all' ? filters.role : '',
    records,
    started,
    active,
    ideas,
    saved,
    toggle,
    browse,
    edit,
    add,
    enter,
    preview,
  }
  const shown = modal?.id ? projects.find((p) => p.id === modal.id) : null
  return (
    <>
      <Navigation
        page={route === 'explore' ? 'explore' : page}
        name={name}
        menu={menu}
        setMenu={setMenu}
        setModal={setModal}
      />
      {menu && (
        <button
          className="shade"
          tabIndex={-1}
          aria-label="Dismiss menu"
          onClick={() => setMenu(false)}
        />
      )}
      <main inert={menu || undefined}>
        {!safe && (
          <div className="wrap error" role="alert">
            Storage is unavailable. Changes may be lost on refresh.
          </div>
        )}
        {project ? (
          <Workspace
            key={project.id}
            project={project}
            record={records[project.id]}
            update={(patch) => update(project, patch)}
            showBrief={() => preview(project)}
            safe={safe}
          />
        ) : detail ? (
          <Detail p={detail} {...props} />
        ) : route === 'explore' ? (
          <React.Suspense
            fallback={
              <div className="wrap galleryLoading" role="status">
                Loading projects…
              </div>
            }
          >
            <Picker {...props} />
          </React.Suspense>
        ) : page === 'all' ? (
          <Catalog {...props} filters={filters} setFilters={setFilters} mode={mode} setMode={setMode} />
        ) : page === 'my' ? (
          <MyProjects key={id} tab={id} {...props} />
        ) : (
          <Dashboard {...props} />
        )}
      </main>
      <footer className="wrap row">
        <span>Saved on this device only</span>
        <button className="textAction" onClick={() => setModal('help')}>
          <CircleHelp size={16} />
          How it works
        </button>
      </footer>
      {modal === 'profile' ? (
        <Profile
          name={name}
          close={close}
          save={(value) => {
            setData({ ...data, name: value })
            close()
          }}
        />
      ) : modal === 'help' ? (
        <Help close={close} />
      ) : modal?.editor ? (
        <Modal title={modal.current ? 'Edit project' : 'Add a Project'} close={close} wide>
          <Editor current={modal.current} ideas={ideas} close={close} save={save} />
        </Modal>
      ) : shown ? (
        <Preview p={shown} close={close} {...props} />
      ) : null}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)

