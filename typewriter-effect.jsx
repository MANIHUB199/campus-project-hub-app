// Adapted from Aceternity UI's TypewriterEffect. Reserve the whole line
// so the call to action stays in place while each character appears.
import React, { useEffect } from 'react'
import { stagger, useAnimate, useInView } from 'motion/react'

const interval = 0.054

export function TypewriterEffect({ id, lines, reduced }) {
  const [scope, animate] = useAnimate()
  const visible = useInView(scope, { once: true, amount: 0.35 })
  const typing = visible && !reduced

  useEffect(() => {
    if (!typing) return
    const controls = animate(
      '.glyph',
      { opacity: [0, 1] },
      {
        duration: interval,
        delay: stagger(interval),
        ease: 'easeOut',
      },
    )
    return () => controls.stop()
  }, [typing, animate])

  let index = 0
  return (
    <h2
      id={id}
      ref={scope}
      aria-label={lines.join(' ')}
      className={'typewriter' + (typing ? ' typing' : '')}
      style={{ '--beat': interval + 's' }}
    >
      {lines.map((line) => (
        <span className="typeLine" key={line} aria-hidden="true">
          {reduced
            ? line
            : Array.from(line, (letter, i) => (
                <span key={i} className="glyph" style={{ '--order': index++ }}>
                  {letter}
                </span>
              ))}
        </span>
      ))}
    </h2>
  )
}
