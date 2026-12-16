import React, { useState, useEffect, useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Shuffle, Check } from 'lucide-react'
import {
  motion,
  MotionConfig,
  AnimatePresence,
  useIsPresent,
  useMotionValue,
  animate,
} from 'motion/react'
import { categories } from './catalog'
import { Preview } from './discovery'
import { brief } from './brief'
import './picker.css'

const first = ['Web Apps', 'Mobile Apps', 'AI/ML', 'Games']
const ordered = [...first, ...categories.filter((c) => !first.includes(c))]
const format = (n) => String(n).padStart(2, '0')
const ease = [0.2, 0.8, 0.2, 1]
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)')
function listenForPreference(update) {
  motionPreference.addEventListener('change', update)
  return () => motionPreference.removeEventListener('change', update)
}
function surprises(ideas) {
  let pool = ideas.filter((p) => p.level === 'Beginner')
  const picks = []
  while (pool.length && picks.length < 3) {
    const pick = pool[Math.floor(Math.random() * pool.length)]
    picks.push(pick.id)
    pool = pool.filter((p) => p.category !== pick.category)
  }
  return picks
}

function Selector({ category, ideas, choose, reduced }) {
  const [expanded, setExpanded] = useState(false)
  const trigger = useRef(null),
    panel = useRef(null),
    rail = useRef(null)
  const names = first.includes(category) ? first : [...first, category]
  useEffect(() => {
    if (!expanded) return
    function dismiss(event) {
      if (!panel.current.contains(event.target) && !trigger.current.contains(event.target))
        setExpanded(false)
    }
    function escape(e) {
      if (e.key === 'Escape') {
        setExpanded(false)
        trigger.current.focus({ preventScroll: true })
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [expanded])
  useLayoutEffect(() => {
    const box = rail.current
    const active = box.querySelector('[aria-pressed=true]')
    const left = active.offsetLeft
    if (left < box.scrollLeft || left + active.offsetWidth > box.scrollLeft + box.clientWidth)
      box.scrollLeft = left - (box.clientWidth - active.offsetWidth) / 2
  }, [category])
  function navigate(e) {
    const buttons = [...e.currentTarget.querySelectorAll('button')]
    const i = buttons.indexOf(e.target)
    if (i < 0) return
    const next = {
      ArrowLeft: i - 1,
      ArrowRight: i + 1,
      ArrowUp: i - 1,
      ArrowDown: i + 1,
      Home: 0,
      End: buttons.length - 1,
    }[e.key]
    if (next == null) return
    e.preventDefault()
    buttons[(next + buttons.length) % buttons.length].focus()
  }
  function fromMenu(c) {
    setExpanded(false)
    trigger.current.focus({ preventScroll: true })
    choose(c)
  }
  return (
    <div className="gallerySelector">
      <motion.div
        layoutScroll
        className="categoryRail"
        ref={rail}
        role="group"
        aria-label="Project categories"
        onKeyDown={navigate}
      >
        {names.map((c) => (
          <button key={c} aria-pressed={category === c} onClick={() => choose(c)}>
            {category === c && (
              <motion.span
                className="railMark"
                aria-hidden="true"
                layoutId={reduced ? undefined : 'galleryCategory'}
                transition={{ duration: reduced ? 0 : 0.37, ease }}
              />
            )}
            <span>{c}</span>
          </button>
        ))}
      </motion.div>
      <button
        ref={trigger}
        className="galleryMenuButton"
        aria-expanded={expanded}
        aria-controls="galleryCategories"
        onClick={() => setExpanded(!expanded)}
      >
        All categories <ChevronDown size={15} />
      </button>
      <div id="galleryCategories" hidden={!expanded} ref={panel} onKeyDown={navigate}>
        {ordered.map((c) => (
          <button key={c} aria-pressed={c === category} onClick={() => fromMenu(c)}>
            {c}
            {c === category && <Check size={15} />}
            <span>{ideas.filter((p) => p.category === c).length}</span>
          </button>
        ))}
        <button className="gallerySurprise" onClick={() => fromMenu('Beginner picks')}>
          <Shuffle size={15} /> Surprise me <span>3 beginner ideas</span>
        </button>
      </div>
    </div>
  )
}
// Each project has the same color at the edge of the reel and in the center.
// The starting color follows the category. Subsequent projects step through the inks.
const inks = [
  { accent: '#ff792e', sheet: '#892f06' },
  { accent: '#ff9d50', sheet: '#562409' },
  { accent: '#ff6b28', sheet: '#9b340b' },
  { accent: '#ffb065', sheet: '#682608' },
  { accent: '#fa843f', sheet: '#461e0d' },
  { accent: '#ff9437', sheet: '#713409' },
  { accent: '#ff763d', sheet: '#963411' },
  { accent: '#ffad73', sheet: '#54200e' },
  { accent: '#ff8533', sheet: '#773008' },
  { accent: '#ff9660', sheet: '#61240a' },
  { accent: '#ff903a', sheet: '#8a3909' },
  { accent: '#ff6932', sheet: '#4f1d0c' },
  { accent: '#ffa746', sheet: '#692904' },
]
function inkFor(category, index) {
  const start = Math.max(0, ordered.indexOf(category))
  return inks[(start + index * 5) % inks.length]
}
const sweep = [0.2, 0.78, 0.19, 1]
const travel = { duration: 0.58, ease: sweep }
function Sheet({ item, dragSide, side, color, direction, reduced, category }) {
  const present = useIsPresent()
  const center = side === 0 && present
  const incoming = present && side !== 0 && dragSide === side
  const visible = center || incoming
  const length = item.title.length
  const sign = side || direction || 1
  const slide = reduced
    ? false
    : !direction
      ? { x: side * 98 + 68 + '%', scale: side ? 0.9 : 1, rotate: side * 3, opacity: 0 }
      : { x: sign * 112 + '%', scale: 0.86, rotate: sign * 6 }
  const still = { duration: 0 }
  const reveal = (delay) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, x: (direction || 1) * 54 },
          animate: { opacity: visible ? 1 : 0, x: visible ? 0 : side * 54 },
          transition: incoming
            ? { duration: 0.18, ease }
            : center
              ? { duration: 0.38, ease, delay }
              : { duration: 0.22, ease: 'easeIn' },
        }
  return (
    <motion.div
      className={'projectSheet ' + (center ? 'onStage' : 'offStage')}
      style={{ backgroundColor: color, zIndex: center ? 2 : present ? 1 : 0 }}
      aria-hidden={!center}
      initial={slide}
      animate={{ opacity: 1, x: side * 98 + '%', scale: side ? 0.9 : 1, rotate: side * 3 }}
      exit={reduced ? undefined : 'leave'}
      variants={{
        leave: (d) => ({ x: (side || -d) * 121 + '%', rotate: (side || -d) * 6, scale: 0.88 }),
      }}
      transition={reduced ? still : travel}
    >
      {(!reduced || center) && (
        <div className="projectPrint">
          <motion.div {...reveal(0.08)} className={center ? 'stageBar' : 'sideBar'}>
            <span>{category}</span>
            <span>
              {item.level} · {item.hours} hrs
            </span>
          </motion.div>
          <div className={center ? 'stageText' : 'sideText'}>
            <motion.div {...reveal(0.17)}>
              <h2 className={length > 24 ? 'longTitle' : length > 15 ? 'mediumTitle' : ''}>
                {item.title}
              </h2>
            </motion.div>
            <motion.p {...reveal(0.23)}>{brief(item)}</motion.p>
            <motion.p {...reveal(0.29)} className="firstLine">
              <strong>First task</strong> {item.steps[0]}
            </motion.p>
          </div>
        </div>
      )}
      {side !== 0 && present ? (
        <motion.div
          className={'neighbor ' + (side < 0 ? 'before' : 'after')}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduced ? still : { delay: 0.32, duration: 0.2 }}
        >
          <span>{item.title}</span>
        </motion.div>
      ) : null}
    </motion.div>
  )
}

function Showcase({ project, projects, position, category, direction, turn, open, reduced }) {
  const count = projects.length
  const [dragSide, setDragSide] = useState(0)
  const offsetX = useMotionValue(0)
  const reel = useRef(null)
  const mouse = useRef(null)
  useLayoutEffect(() => {
    mouse.current = null
    setDragSide(0)
    offsetX.jump(0)
  }, [reduced, category, offsetX])

  // A mouse sweep turns one page. Rearm after a pause or a reversal,
  // never from a stationary cursor or from entering the reel alone.
  function resetMouse() {
    mouse.current = null
  }
  function browseByMouse({ pointerType, buttons, clientX: x, clientY: y, timeStamp: time }) {
    if (pointerType !== 'mouse' || buttons) {
      resetMouse()
      return
    }
    const last = mouse.current
    if (!last) {
      mouse.current = { x, y, time, startX: x, startY: y, locked: 0 }
      return
    }
    if (x === last.x && y === last.y) return
    // Allow a brief hesitation within a sweep, even on a busy display.
    const threshold = 64
    if (time - last.time > 520) {
      last.startX = last.x
      last.startY = last.y
      last.locked = 0
    }
    last.x = x
    last.y = y
    last.time = time
    if (last.locked) {
      // Measure a reversal from the farthest point, ignoring small jitters.
      if ((x - last.startX) * last.locked >= 0 || Math.abs(y - last.startY) > 40) {
        last.startX = x
        last.startY = y
      }
      if (Math.abs(x - last.startX) < threshold) return
      last.locked = 0
    }
    const dx = x - last.startX,
      dy = y - last.startY
    if (Math.abs(dy) > 20 && Math.abs(dy) * 1.6 > Math.abs(dx)) {
      last.startX = x
      last.startY = y
      return
    }
    if (Math.abs(dx) >= threshold) {
      last.startX = x
      last.startY = y
      last.locked = Math.sign(dx)
      turn(last.locked)
    }
  }

  // Touch and pen gestures follow the contact point. Settle it with the same easing
  // as the individual sheets so release continues from the dragged position.
  function pan(event, { offset }) {
    if (event.pointerType === 'mouse') return
    if (reduced || Math.abs(offset.y) > Math.abs(offset.x)) return
    const limit = reel.current.clientWidth * 0.85
    setDragSide(Math.abs(offset.x) < 22 ? 0 : offset.x < 0 ? 1 : -1)
    offsetX.set(Math.max(-limit, Math.min(limit, offset.x)))
  }
  function settle(event, { offset, velocity }) {
    if (event.pointerType === 'mouse') return
    setDragSide(0)
    const horizontal = Math.abs(offset.x) > Math.abs(offset.y)
    const flick = Math.abs(offset.x) > 16 && Math.abs(velocity.x) > 400
    const advance = horizontal && (Math.abs(offset.x) > 55 || flick)
    if (!reduced) animate(offsetX, 0, advance ? travel : { duration: 0.24, ease })
    if (advance) turn(offset.x < 0 ? 1 : -1)
  }
  const tap = reduced ? undefined : { scale: 0.91 }
  return (
    <section
      className="showcase"
      tabIndex={0}
      aria-label="Featured project"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.target.tagName === 'INPUT') return
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          turn(e.key === 'ArrowRight' ? 1 : -1)
        }
      }}
    >
      <motion.div
        className="reel"
        aria-live="polite"
        aria-atomic="true"
        ref={reel}
        style={{ x: offsetX }}
        onPointerMove={browseByMouse}
        onPointerLeave={resetMouse}
        onPointerDown={resetMouse}
        onPanStart={(event) => {
          if (event.pointerType !== 'mouse') offsetX.stop()
        }}
        onPan={pan}
        onPanEnd={settle}
      >
        <AnimatePresence custom={direction}>
          {[-1, 0, 1].map((side) => {
            const index = (position - 1 + side + count) % count
            const item = projects[index]
            return (
              <Sheet
                key={category + item.id}
                {...{ side, category, item, direction, reduced, dragSide }}
                color={inkFor(category, index).sheet}
              />
            )
          })}
        </AnimatePresence>
      </motion.div>
      <div className="stageControls">
        <motion.button
          className="galleryPreview"
          aria-haspopup="dialog"
          onClick={(e) => open(project, e.currentTarget)}
          whileTap={tap}
          whileHover={reduced ? undefined : 'hover'}
        >
          Preview project{' '}
          <motion.span variants={{ hover: { x: 4 } }}>
            <ArrowRight size={18} />
          </motion.span>
        </motion.button>
        <span className="browseHint">
          <span>Move mouse left or right</span>
          <span>Swipe to browse</span>
        </span>
        <div className="reelProgress">
          <div aria-hidden="true" className="trackMarks">
            {projects.map((p, i) => (
              <span key={p.id}>
                {i === position - 1 && (
                  <motion.i
                    layoutId={reduced ? undefined : 'projectPosition'}
                    transition={reduced ? { duration: 0 } : { duration: 0.25, ease }}
                  />
                )}
              </span>
            ))}
          </div>
          <input
            type="range"
            min={1}
            max={count}
            step={1}
            value={position}
            aria-label="Choose featured project"
            aria-valuetext={project.title + ', ' + position + ' of ' + count}
            onChange={(e) => turn(e.currentTarget.valueAsNumber - position)}
          />
        </div>
        <span className="position" aria-label={'Project ' + position + ' of ' + count}>
          <b>{format(position)}</b> / {format(count)}
        </span>
      </div>
    </section>
  )
}
export default function Picker(props) {
  const { ideas, browse, enter } = props
  const [state, setState] = useState(() => history.state?.picker || {})
  const [direction, setDirection] = useState(0)
  const reduced = useSyncExternalStore(listenForPreference, () => motionPreference.matches)
  const { random, previewId } = state
  const category = random
    ? 'Beginner picks'
    : categories.includes(state.category)
      ? state.category
      : first[0]
  const preview = ideas.find((p) => p.id === previewId)
  const matches = random
    ? random.map((id) => ideas.find((p) => p.id === id)).filter(Boolean)
    : ideas.filter((p) => p.category === category)
  const pos = Math.max(
    0,
    matches.findIndex((p) => p.id === state.featured),
  )
  const project = matches[pos]
  const intro = useRef(null),
    closing = useRef(false),
    origin = useRef(null)
  // Give previews a history entry without changing the hash or remounting the picker.
  useLayoutEffect(() => {
    function restore() {
      if (location.hash !== '#/explore') return
      const snapshot = history.state?.picker || {}
      closing.current = false
      setState(snapshot)
      if (snapshot.y != null) window.scrollTo(0, snapshot.y)
    }
    restore()
    intro.current.focus({ preventScroll: true })
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])
  useEffect(() => {
    if (previewId || !origin.current) return
    origin.current.focus({ preventScroll: true })
    origin.current = null
  }, [previewId])
  function remember(next) {
    history.replaceState({ picker: next }, '')
    setState(next)
  }

  function choose(name) {
    const shuffle = name === 'Beginner picks'
    if (category === name && !shuffle) return
    setDirection(ordered.indexOf(name) < ordered.indexOf(category) ? -1 : 1)
    remember({ category: name, random: shuffle ? surprises(ideas) : undefined })
  }
  function turn(step) {
    if (!step) return
    setDirection(Math.sign(step))
    const next = matches[(pos + step + matches.length) % matches.length]
    remember({ category, random, featured: next.id })
  }
  function open(p, button) {
    if (history.state?.picker?.previewId) return
    origin.current = button
    const base = { ...state, category, featured: project.id, y: scrollY }
    history.replaceState({ picker: base }, '')
    const next = { ...base, previewId: p.id }
    history.pushState({ picker: next }, '')
    setState(next)
  }
  function finish(p) {
    if (closing.current) return
    closing.current = true
    if (p) enter(p, true)
    else history.back()
  }

  return (
    <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
      <motion.div
        className="pickerPage"
        initial={false}
        animate={{ '--accent': inkFor(category, pos).accent }}
        transition={{ duration: reduced ? 0 : 0.4, ease }}
      >
        <div className="wrap galleryIntro">
          <h1 ref={intro} tabIndex={-1}>
            What do you want to <span>build?</span>
          </h1>
          <a
            href="#/all"
            onClick={(e) => {
              if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
                e.preventDefault()
                browse()
              }
            }}
          >
            Browse full catalog <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="galleryBand">
          <div className="wrap">
            <Selector category={category} ideas={ideas} choose={choose} reduced={reduced} />
            {project && (
              <Showcase
                {...{ project, category, direction, turn, open, reduced }}
                position={pos + 1}
                projects={matches}
              />
            )}
          </div>
        </div>
        <section className="wrap galleryList" aria-label="Other projects">
          <h2>{random ? 'Other beginner picks' : 'More in ' + category}</h2>
          {matches.map((p, i) =>
            p.id === project.id ? null : (
              <button
                key={p.id}
                className="galleryRow"
                onClick={(e) => open(p, e.currentTarget)}
                aria-haspopup="dialog"
              >
                <span className="rowNumber">{format(i + 1)}</span>
                <strong>{p.title}</strong>
                <span className="rowMeta">
                  {p.level} · {p.hours} hrs
                </span>
                <ArrowUpRight size={17} />
              </button>
            ),
          )}
        </section>
        {preview && (
          <Preview {...props} p={preview} returnToIdeas close={() => finish()} enter={finish} />
        )}
      </motion.div>
    </MotionConfig>
  )
}
