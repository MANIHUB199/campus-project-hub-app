import { motifs } from './motifs'
import React from 'react'
import {
  Globe2,
  Smartphone,
  BrainCircuit,
  ChartNoAxesCombined,
  PenTool,
  Cpu,
  TerminalSquare,
  Gamepad2,
  Cloud,
  Accessibility,
  Leaf,
  HeartHandshake,
  GraduationCap,
} from 'lucide-react'
import { categories } from './catalog'

export const symbols = [
  Globe2,
  Smartphone,
  BrainCircuit,
  ChartNoAxesCombined,
  PenTool,
  Cpu,
  TerminalSquare,
  Gamepad2,
  Cloud,
  Accessibility,
  Leaf,
  HeartHandshake,
  GraduationCap,
]
export function SymbolIcon({ category, size = 16 }) {
  const Icon = symbols[categories.indexOf(category)] || GraduationCap
  return <Icon size={size} aria-hidden="true" />
}
const orange = '#f56c19',
  ink = '#411902',
  pale = '#ffae61',
  light = '#ffddac',
  white = '#fff1d9'
const line = (d, fill = 'none') => <path d={d} fill={fill} />
const windowTop = (
  <>
    <rect x="-57" y="-36" width="114" height="72" rx="6" fill={white} />
    <path fill={pale} d="M-57-23v-7q0-6 6-6H51q6 0 6 6v7Z" />
    {[-49, -43, -37].map((x) => (
      <circle cx={x} cy="-29" r="1" key={x} />
    ))}
  </>
)
const sprout = (
  <>
    {line('M0 1Q-41 1-39-29-6-29 0 1', pale)}
    {line('M0-6Q-3-37 33-39 38-6 0-6', orange)}
    {line('M0 18Q-5-4 21-28M0 0L-25-20')}
  </>
)
const drawings = [
  <g transform="rotate(-6)">
    {windowTop}
    {line('M-45-13h29V24h-29z', light)}
    {line('M-6-10H38M-6-3H22M-6 5H11M-6 14h19M-40-5h18M-40 3h11')}
    <g transform="translate(42 11) rotate(15)">
      {line('M-20-10l4 32h40l4-32Z', orange)}
      {line('M-8-3v-10a12 12 0 0 1 24 0v10')}
      <path stroke={white} d="M-3 8l5 5 10-11" fill="none" />
    </g>
  </g>,
  <g>
    {line('M-66 27l32-51 29 51Z', pale)}
    {line('M-50 1l16-25 14 25-13-7-6 8Z', white)}
    <circle cx="41" cy="-16" r="14" fill={pale} />
    {line('M-3 27q41-50 70 0Z', light)}
    <g transform="rotate(9)">
      <rect x="-21" y="-42" width="47" height="86" rx="9" fill={orange} />
      <rect x="-24" y="-42" width="46" height="85" rx="9" fill={white} />
      {line('M-8-36H6M-6 37H4M-17 8V0m7 20v-34m7 25V-6m7 27v-37m7 26v-13m6 10V2')}
    </g>
  </g>,
  <g>
    <g transform="rotate(-11)">
      <rect x="-54" y="-34" width="85" height="66" rx="5" fill={pale} />
      <rect x="-50" y="-37" width="85" height="65" rx="5" fill={white} />
      {line('M-43 20l24-28L1 12 14 3l15 17Z', pale)}
      <circle cx="-31" cy="-18" r="7" fill={orange} />
    </g>
    <g transform="translate(23 -2) rotate(-44)">
      <rect x="-6" y="23" width="12" height="38" rx="5" fill={orange} />
      <circle r="29" fill={orange} />
      <circle r="24" fill={light} />
      <circle r="16" strokeDasharray="4 5" fill="none" />
      {line('M-9 0H9M0-9V9')}
    </g>
  </g>,
  <g>
    {line('M-63 35H65M-59 31V9h20v22M-28 31v-45h20v45M3 31V0h20v31M34 31v-58h20v58', pale)}
    {line('M-54-8l35-23L12-16l42-25M40-42l14 1-5 13')}
    <circle cx="-19" cy="-31" r="4" fill={white} />
    <circle cx="12" cy="-16" r="4" fill={white} />
    {line('M-59 31V9h20v22zM3 31V0h20v31z', orange)}
  </g>,
  <g transform="rotate(-6)">
    {windowTop}
    <rect x="-46" y="-13" width="47" height="36" rx="3" fill={light} />
    {line('M-47 21l16-18 10 10 7-8L0 20M12-10h35M12 0h22M12 10h32')}
    {line('M27 3L60 24l-15 2 7 15-8 4-7-16-9 9Z', orange)}
  </g>,
  <g transform="rotate(10)">
    {[-30, -10, 10, 30].map((x) => (
      <g key={x}>{line(`M${x}-42v84M-51 ${x}H51`)}</g>
    ))}
    <rect x="-40" y="-35" width="80" height="70" rx="6" fill={orange} />
    <rect x="-30" y="-26" width="60" height="52" rx="4" fill={white} />
    {line('M-21-1q21-23 42 0M-13 7q13-14 26 0M-5 14q5-5 10 0')}
  </g>,
  <g transform="rotate(-7)">
    {windowTop}
    {line('M-37-7l14 12-14 12M-11 17h19')}
    <rect x="23" y="0" width="46" height="38" rx="6" fill={orange} />
    <path d="M39 12l-8 7 8 7m14-14 8 7-8 7" stroke={white} fill="none" />
  </g>,
  <g transform="rotate(-9)">
    {line(
      'M0-26q-4-11 2-15M-37-22Q-60-25-65 24q-2 28 25 4l10-10h60l10 10q27 24 25-4-5-49-28-46Z',
      orange,
    )}
    {line('M-37-28Q-60-31-65 18q-2 28 25 4l10-10h60l10 10q27 24 25-4-5-49-28-46Z', white)}
    {line('M-40-18h9v10h10v9h-10v10h-9V1h-10v-9h10Z', pale)}
    <circle cx="38" cy="-12" r="6" fill={orange} />
    <circle cx="25" cy="1" r="6" fill={pale} />
  </g>,
  <g>
    {line('M-40 14a20 20 0 0 1 0-40Q-11-58 12-26q18-8 24 10a15 15 0 0 1 3 30Z', white)}
    <rect x="-44" y="-4" width="88" height="20" rx="5" fill={pale} />
    <rect x="-44" y="20" width="88" height="20" rx="5" fill={orange} />
    {line('M-35 6h21M-35 30h21M31 6h1M31 30h1')}
  </g>,
  <g>
    {line('M-49-7a42 42 0 1 0 71-21', pale)}
    <circle cy="-31" r="10" fill={white} />
    <path d="M-33-15l33 6 33-6M0-8V6L-17 35M0 6l17 29" fill="none" strokeWidth="8" />
  </g>,
  <g>
    {sprout}
    {line('M-27 12h54l-6 29h-42Z', orange)}
    <rect x="-32" y="6" width="64" height="10" rx="3" fill={white} />
    {line('M-57 35Q-40 11-33 39l-24-4-9-8M36 39q-2-25 27-24-7 20-27 24L55 24', pale)}
  </g>,
  <g>
    {line('M0 14Q-47-12-29-29q14-12 29 3 15-15 29-3Q47-12 0 14Z', orange)}
    {line('M-57 16q23-19 44-5L9 13q11 2 2 11l34-13q15-4 11 8L6 40l-48-6Z', white)}
    {line('M-15 21l26 3M-66 13l16-6 17 31-17 5Z', pale)}
  </g>,
  <g transform="rotate(-3)">
    {line('M-61-18Q-20-26 0-11Q32-22 61-13V37Q21 28 0 40Q-19 28-61 34Z', orange)}
    {line('M-54-26Q-24-31 0-15Q23-28 54-21V30Q23 24 0 35Q-24 21-54 28Z', white)}
    {line(
      'M0-15V35M-44-12Q-24-13-11-5M-44-2Q-25-3-11 5M-44 8Q-23 7-11 15M10-5l19-6M10 5l23-6M10 15l14-4',
    )}
    <g transform="translate(32 -16) rotate(31)">
      {line('M-6-29h12v51L0 34l-6-12Z', pale)}
      {line('M-6-20H6M-6 22H6M0-20V21')}
    </g>
  </g>,
]
export function Illustration({ p }) {
  const index = categories.indexOf(p.category)
  const Icon = motifs[p.id]
  const variant = (p.sequence + index) % 4
  return (
    <div aria-hidden="true" className={'illustration pattern' + ((index + (p.sequence || 0)) % 3)}>
      <svg
        viewBox="0 0 300 114"
        fill="none"
        stroke={ink}
        strokeWidth="2.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g transform="translate(150 57)">
          <ellipse cx="1" cy="40" rx="71" ry="4" fill="#f68c43" stroke="none" />
          <path
            stroke={orange}
            strokeWidth="1.6"
            d="M-90 -25q8 1 9-9 1 10 9 9-8 1-9 10-1-10-9-10M72 12q6 0 7-8 1 8 7 8-7 1-7 8-1-8-7-8M68-28l6-5m-4 12 9-1M-82 17h10m-5-5v10"
          />
          <g stroke={orange} strokeWidth="1.3" strokeDasharray="3 5">
            <path d="M-148 23q47-37 37-4t45-4M91-14q29 28 25 5t35 18" />
          </g>
          {Icon ? (
            <g transform={'rotate(' + (p.sequence % 2 ? '-7' : '7') + ')'}>
              {variant === 0 ? (
                <>
                  <circle cy="-1" r="41" fill={pale} />
                  <circle cx="3" cy="-4" r="39" fill={white} />
                  <path d="M-55 26h22M39-20h15" stroke={orange} />
                </>
              ) : variant === 1 ? (
                <>
                  {windowTop}
                  <path d="M-70 35H70l-6 7H-61Z" fill={pale} />
                </>
              ) : variant === 2 ? (
                <>
                  <rect
                    x="-46"
                    y="-35"
                    width="75"
                    height="70"
                    rx="4"
                    fill={orange}
                    transform="rotate(-14)"
                  />
                  <rect x="-29" y="-38" width="74" height="74" rx="4" fill={white} />
                  <path d="M-18 26H35M-18 31H12" />
                </>
              ) : (
                <>
                  <path d="M-50 22l-7-47q-1-7 5-7h34l11 9h50q7 0 7 7V35H-50Z" fill={orange} />
                  <path d="M-49-15H58l-9 51h-99Z" fill={white} />
                </>
              )}
              <g
                transform={
                  [
                    'translate(-21 -28)',
                    'translate(-22 -16)',
                    'translate(-15 -31)',
                    'translate(-21 -11)',
                  ][variant]
                }
                color={ink}
              >
                <Icon size={variant === 0 ? 48 : 44} strokeWidth={1.45} fill={light} />
              </g>
            </g>
          ) : (
            drawings[index] || drawings[12]
          )}
        </g>
      </svg>
    </div>
  )
}
