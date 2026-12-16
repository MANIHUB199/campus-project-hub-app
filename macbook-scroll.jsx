// Adapted from Aceternity UI's MacbookScroll registry component.
// The display holds live React content and the case scales with its container.
import React, { useRef, useSyncExternalStore } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import {
  SunDim,
  Sun,
  PanelsTopLeft,
  Search,
  Mic,
  Moon,
  Rewind,
  Play,
  FastForward,
  VolumeX,
  Volume1,
  Volume2,
  Fingerprint,
} from 'lucide-react'
import './macbook.css'

const compact = window.matchMedia('(max-width: 760px)')
function subscribe(notify) {
  compact.addEventListener('change', notify)
  return () => compact.removeEventListener('change', notify)
}

export default function MacbookScroll({ reduced, title, actions, children }) {
  const ref = useRef(null)
  const mobile = useSyncExternalStore(subscribe, () => compact.matches)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 64px', 'end start'] })
  const end = mobile ? 1.31 : 1.62
  const scaleX = useTransform(scrollYProgress, [0, 0.32], [1.18, end])
  const scaleY = useTransform(scrollYProgress, [0, 0.32], [0.77, end])
  const rotateX = useTransform(scrollYProgress, [0.08, 0.32], [-28, 0])
  const y = useTransform(scrollYProgress, [0, 0.32], ['0%', mobile ? '37%' : '47%'])
  const textY = useTransform(scrollYProgress, [0, 0.22], [0, mobile ? 12 : 42])
  const textOpacity = useTransform(scrollYProgress, [0, mobile ? 0.32 : 0.17], [1, 0])
  const deckOpacity = useTransform(scrollYProgress, [0.19, 0.3], [1, 0])

  return (
    <section ref={ref} className="macIntro" aria-labelledby="placement-title">
      <motion.div className="macCopy" style={reduced ? {} : { y: textY, opacity: textOpacity }}>
        {title}
      </motion.div>
      <div className="heroActions">{actions}</div>
      <div className="macBody">
        <motion.div
          className="macDeck"
          aria-hidden="true"
          style={reduced ? {} : { opacity: deckOpacity }}
        >
          <div className="macHinge" />
          <div className="macKeys">
            <div className="macSpeaker" />
            <Keypad />
            <div className="macSpeaker" />
          </div>
          <div className="macTrackpad" />
          <div className="macLip" />
        </motion.div>
        <motion.div className="macLid" style={reduced ? {} : { scaleX, scaleY, rotateX, y }}>
          <div className="hero">{children}</div>
        </motion.div>
      </div>
    </section>
  )
}

const functions = [
  SunDim,
  Sun,
  PanelsTopLeft,
  Search,
  Mic,
  Moon,
  Rewind,
  Play,
  FastForward,
  VolumeX,
  Volume1,
  Volume2,
  Fingerprint,
]
const rows = [
  [
    'esc',
    ...functions.map((Icon, i) => (
      <React.Fragment key={i}>
        <Icon />
        {i < 12 && <small>F{i + 1}</small>}
      </React.Fragment>
    )),
  ],
  ['`', ...'1234567890-=', 'delete'],
  ['tab', ...'QWERTYUIOP[]', '\\'],
  ['caps lock', ...'ASDFGHJKL;', "'", 'return'],
  ['shift', ...'ZXCVBNM,./', 'shift'],
  ['fn', 'control', 'option', '⌘', ' ', '⌘', 'option', '◀', '▲▼', '▶'],
]
function Keypad() {
  return (
    <div className="macKeypad">
      {rows.map((row, i) => (
        <div className="macKeyRow" key={i}>
          {row.map((key, j) => (
            <span key={j} className={typeof key === 'string' && key.length > 1 ? 'wideKey' : ''}>
              {key}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
