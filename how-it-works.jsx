import React, { useRef, useState, useLayoutEffect, useSyncExternalStore } from 'react'
import { go } from './shared'
import { ArrowRight } from 'lucide-react'

const steps = [
  [
    'Pick a role.',
    'Choose Code, Design, Research or Test to see a first task and find projects that fit how you want to contribute.',
  ],
  [
    'Find an idea.',
    'Narrow the catalog by category, difficulty or time. Open Quick Preview to see the problem, the outcome and the skills you’ll need.',
  ],
  [
    'Start small.',
    'Start the project and open the first milestone. Pick one thing you can finish today, like a sketch or a working search field.',
  ],
  [
    'Save your proof.',
    'Add a work note or a link to what you made. Mark the task complete and your progress updates on this device.',
  ],
  [
    'Finish and share.',
    'Resume from My Projects to finish each milestone. Check your work against the project brief, then share your final link with a classmate.',
  ],
]
const route =
  'M65 438 C150 423 181 357 115 316 C38 268 114 225 245 242 S440 237 398 186 S213 168 240 100 Q252 66 325 51'
function Chart({ line, dot, active }) {
  return (
    <svg className="pathChart" viewBox="0 0 500 490" aria-hidden="true">
      <defs>
        <radialGradient id="aura">
          <stop stopColor="var(--rust)" stopOpacity=".38" />
          <stop offset="1" stopColor="var(--rust)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="249" cy="241" r="238" fill="url(#aura)" />
      <g fill="none" stroke="var(--accent)" strokeOpacity=".15">
        {[68, 118, 172, 229].map((r) => (
          <circle key={r} cx="249" cy="241" r={r} />
        ))}
        <ellipse cx="249" cy="241" rx="234" ry="90" transform="rotate(-38 249 241)" />
      </g>
      {Array.from({ length: 85 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 135.43) % 498}
          cy={(i * i * 19.27) % 487}
          r={i % 4 === 0 ? 1.8 : 1}
          fill="var(--soft)"
          opacity={0.15 + (i % 6) * 0.1}
        />
      ))}
      <path
        d={route}
        stroke="#ae7354"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="1 10"
      />
      <path
        ref={line}
        d={route}
        stroke="var(--accent)"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset="1"
      />
      <g ref={dot} className="traveller">
        <circle r="14" fill="var(--hover)" opacity=".55" />
        <circle r="7" fill="white" />
      </g>
      {steps.map(([label], i) => (
        <g key={label} className={i <= active ? 'stop reached' : 'stop'}>
          <circle r="21" />
          <text textAnchor="middle" y="7">
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  )
}
const shortScreen = window.matchMedia('(max-height:540px)')
function subscribe(update) {
  shortScreen.addEventListener('change', update)
  return () => shortScreen.removeEventListener('change', update)
}
export default function HowItWorks({ reduced }) {
  const short = useSyncExternalStore(subscribe, () => shortScreen.matches)
  const simple = reduced || short
  const root = useRef(null),
    line = useRef(null),
    dot = useRef(null)
  const [active, setActive] = useState(0)
  useLayoutEffect(() => {
    if (simple) return
    const box = root.current,
      path = line.current
    const length = path.getTotalLength()
    function place(node, fraction) {
      const { x, y } = path.getPointAtLength(length * fraction)
      node.setAttribute('transform', 'translate(' + x + ' ' + y + ')')
    }
    path.parentElement
      .querySelectorAll('.stop')
      .forEach((node, i) => place(node, i / (steps.length - 1)))
    let frame = 0
    function paint() {
      frame = 0
      const { top, height } = box.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, -top / (height - box.firstElementChild.offsetHeight)))
      const step = Math.min(steps.length - 1, Math.floor(progress * steps.length))
      setActive(step)
      path.style.strokeDashoffset = 1 - progress
      place(dot.current, progress)
      dot.current.style.visibility = progress === 0 || progress === 1 ? 'hidden' : 'visible'
    }
    const update = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    paint()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const observer = new ResizeObserver(update)
    observer.observe(document.querySelector('main'))
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [simple])
  function jump(i) {
    const box = root.current
    const range = box.offsetHeight - box.firstElementChild.offsetHeight
    window.scrollTo(0, scrollY + box.getBoundingClientRect().top + (range * (i + 0.1)) / steps.length)
  }
  return (
    <section aria-labelledby="how" ref={root} className={'guide' + (simple ? ' simple' : '')}>
      <div className="guideStage">
        <div className="wrap guideGrid">
          {!simple && <Chart line={line} dot={dot} active={active} />}
          <div className="instructions">
            <h2 id="how">How It Works</h2>
            <div className="stepStack" aria-live="polite">
              {steps.map(([title, detail], i) => (
                <div className="guideStep" key={title} aria-hidden={!simple && i !== active}>
                  <strong>
                    Step {i + 1} of {steps.length}
                  </strong>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              ))}
            </div>
            {!simple && (
              <div className="dashes" aria-label="Go to step" role="group">
                {steps.map(([label], i) => (
                  <button
                    key={label}
                    aria-current={active === i ? 'step' : undefined}
                    aria-label={'Step ' + (i + 1) + ' · ' + label}
                    onClick={() => jump(i)}
                  />
                ))}
              </div>
            )}
            <button className="guideBrowse" onClick={() => go('explore')}>
              Explore the catalog <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
