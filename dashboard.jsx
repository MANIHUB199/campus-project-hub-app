import React, { useState, useEffect, useSyncExternalStore } from 'react'
import { ArrowRight, Plus, CodeXml, PenTool, SearchCheck, ShieldCheck, Check } from 'lucide-react'
import { RoleMark } from './marks'
import { TypewriterEffect } from './typewriter-effect'
import HowItWorks from './how-it-works'
import MacbookScroll from './macbook-scroll'
import HeroGlobe from './globe'
import { Meter, nextIndex, Launch } from './shared'
import { roles, categories } from './catalog'
import { tasksOf } from './projects'
import { SymbolIcon } from './illustration'

const choices = [
  [
    'Code',
    'Build apps and tools',
    CodeXml,
    'Build a search box',
    [
      'Create a list of five campus events.',
      'Filter the list as someone types an event name.',
      'Show a helpful message when nothing matches.',
    ],
  ],
  [
    'Design',
    'Shape user experiences',
    PenTool,
    'Sketch a booking flow',
    [
      'Draw a room list with available time slots.',
      'Show how a student selects a time and confirms.',
      'Ask a classmate to try the flow without hints.',
    ],
  ],
  [
    'Research',
    'Explore data and insights',
    SearchCheck,
    'Find a gap in campus transit',
    [
      'Ask three commuters about their last trip to campus.',
      'Mark where each person lost the most time.',
      'Summarize one shared problem with a quote.',
    ],
  ],
  [
    'Test',
    'Find bugs and improve quality',
    ShieldCheck,
    'Test a sign-up form',
    [
      'Try a valid email, a blank field and a typo.',
      'Compare the feedback with what you expected.',
      'Document one issue with steps to reproduce it.',
    ],
  ],
]
const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (notify) => {
  preference.addEventListener('change', notify)
  return () => preference.removeEventListener('change', notify)
}
const words = ['Build', 'Design', 'Test', 'Ship']
function Headline({ reduced }) {
  const [word, setWord] = useState(0)
  useEffect(() => {
    if (reduced) {
      setWord(0)
      return
    }
    const timer = setInterval(() => setWord((n) => (n + 1) % words.length), 2000)
    return () => clearInterval(timer)
  }, [reduced])
  return (
    <h2 aria-label="Build something worth showing.">
      <span className="wordSlot" aria-hidden="true">
        <span className="wordTrack" style={{ transform: 'translateY(-' + word * 100 + '%)' }}>
          {words.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </span>
      </span>{' '}
      something
      <br />
      worth{' '}
      <span className="signed">
        showing.
        <svg viewBox="0 0 320 16" aria-hidden="true">
          <path pathLength="1" d="M3 12 Q137 -4 315 8" />
        </svg>
      </span>
    </h2>
  )
}
function RoleHeading() {
  const node = React.useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -5% 0px' },
    )
    observer.observe(node.current)
    return () => observer.disconnect()
  }, [])
  return (
    <h2 ref={node} id="chooseRole">
      {'How do you want to contribute?'.split(' ').map((w, i) => (
        <React.Fragment key={w}>
          <span>
            <span style={{ animationDelay: i * 60 + 'ms' }}>{w}</span>
          </span>{' '}
        </React.Fragment>
      ))}
    </h2>
  )
}
function Chooser({ browse }) {
  const [{ index, play }, setChoice] = useState({ index: 0, play: 0 })
  const [title, , Icon, task, steps] = choices[index]
  function select(i) {
    setChoice((prev) => ({ index: i, play: prev.play + 1 }))
  }
  function move(e) {
    const target = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 2,
      ArrowDown: index + 2,
      Home: 0,
      End: choices.length - 1,
    }[e.key]
    if (target === undefined) return
    e.preventDefault()
    const next = (target + choices.length) % choices.length
    e.currentTarget.children[next].focus()
    select(next)
  }
  return (
    <section className="chooser">
      <div className="sectionHead">
        <RoleHeading />
      </div>
      <div className="roleLayout">
        <div className="roles" role="tablist" aria-labelledby="chooseRole" onKeyDown={move}>
          {choices.map(([name, desc], i) => (
            <button
              className={'role role' + i}
              key={name}
              onClick={() => select(i)}
              role="tab"
              id={'role' + i}
              aria-label={name}
              aria-selected={index === i}
              tabIndex={index === i ? 0 : -1}
              aria-controls="roleTask"
            >
              <RoleMark i={i} />
              <span className="choiceTick">{index === i && <Check size={14} strokeWidth={3} />}</span>
              <strong>{name}</strong>
              <span>{desc}</span>
            </button>
          ))}
        </div>
        <div id="roleTask" role="tabpanel" aria-labelledby={'role' + index}>
          <div className="taskIntro" key={play}>
            <div className="introHeader">
              <div className="drawIcon">
                <Icon
                  ref={(svg) => {
                    if (svg) for (const shape of svg.children) shape.setAttribute('pathLength', '1')
                  }}
                  size={36}
                  strokeWidth={1.7}
                />
              </div>
              <div>
                <p>{title} · First task</p>
                <h3>{task}</h3>
              </div>
            </div>
            <ol>
              {steps.map((s, i) => (
                <li key={s} style={{ animationDelay: 150 + 80 * i + 'ms' }}>
                  {s}
                </li>
              ))}
            </ol>
            <button className="primary" onClick={() => browse({ role: roles[index] })}>
              See matching projects <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
export default function Dashboard({ active, ideas, browse, add, ...props }) {
  const recent = active[0]
  const reduced = useSyncExternalStore(subscribe, () => preference.matches)
  return (
    <>
      <MacbookScroll
        reduced={reduced}
        title={
          <>
            <h1 id="placement-title">
              Build your <span>placement portfolio.</span>
            </h1>
            <p>Pick a project, document your progress, and show your work at your next interview.</p>
          </>
        }
        actions={
          <>
            <button className="primary" onClick={() => browse()}>
              Explore Projects <ArrowRight size={19} />
            </button>
            <button className="secondary" onClick={add}>
              <Plus size={18} /> Add a Project
            </button>
          </>
        }
      >
        <HeroGlobe />
        <div className="macContent">
          <div className="macBrand">
            <img src="./brand.svg" alt="" /> Campus Project Hub
          </div>
          <Headline reduced={reduced} />
          <div className="macStats">
            <span>
              <b>{ideas.length}</b> project ideas
            </span>
            <span>
              <b>{categories.length}</b> categories
            </span>
          </div>
        </div>
      </MacbookScroll>
      <div className="wrap homeContent">
        {recent && (
          <section className="continue">
            <div className="row sectionHead">
              <h2>Continue Building</h2>
              <a className="textAction" href="#/my">
                My Projects
                <ArrowRight size={16} />
              </a>
            </div>
            <div className="recent">
              <div className="recentIcon">
                <SymbolIcon category={recent.category} size={28} />
              </div>
              <div>
                <h3>{recent.title}</h3>
                <p>Up next · {tasksOf(recent)[nextIndex(recent, props.records[recent.id])][0]}</p>
              </div>
              <Meter project={recent} record={props.records[recent.id]} />
              <Launch p={recent} {...props} />
            </div>
          </section>
        )}
        <Chooser browse={browse} />
      </div>
      <HowItWorks reduced={reduced} browse={browse} />
      <section className="wrap closing" aria-labelledby="closing-title">
        <TypewriterEffect
          id="closing-title"
          lines={['What will you demo', 'at your next interview?']}
          reduced={reduced}
        />
        <a className="primary" href="#/explore">
          Find a project <ArrowRight size={19} aria-hidden="true" />
        </a>
      </section>
    </>
  )
}
