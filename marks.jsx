import React from 'react'

const art = [
  <g transform="rotate(-8 56 47)">
    <path
      d="M35 27 13 45q-5 5 0 10l22 19 7-3v-9L27 50l15-12v-8Z M77 23l22 19q6 5 0 10L77 71l-7-4V57l15-11-15-13v-8Z M60 12l11 3-16 68-10-4-3-6Z"
      fill="#772604"
    />
    <path
      d="M34 23 10 41q-5 5 0 10l24 19 6-12-17-13 17-12Z M76 18l22 19q6 5 0 10L76 66l-7-12 16-12-16-14Z M58 9 70 12 53 78l-12-3Z"
      fill="url(#code)"
      stroke="#ffd9a4"
      strokeWidth="1"
    />
    <path
      d="M11 42 34 24m24-14 11 3-16 64m16-49 7-9 21 18"
      stroke="#fff2dc"
      opacity=".8"
      fill="none"
      strokeWidth="2"
    />
    <path d="M41 75l12 3 2 5-10-4M40 58l2 4-7 12-1-4M69 54l7 12 1 5-7-4" fill="#ce4508" />
  </g>,
  <g transform="translate(58 45) rotate(38)">
    <path d="M-19-19h38l11 31L1 49l-31-37Z" fill="#772604" />
    <path d="M-20-22h40L30 8 0 45-30 8Z" fill="url(#design)" stroke="#ffb489" strokeWidth="1.5" />
    <path d="M-20-22-30 8 0 45-17 7l9-26Z" fill="#ffc793" opacity=".62" />
    <path d="M0 44V6" stroke="#772604" strokeWidth="4" />
    <circle r="8" fill="#772604" />
    <circle r="6.6" cy="1.5" fill="#ffe7df" />
    <rect x="-23" y="-39" width="46" height="20" rx="6" fill="#772604" />
    <rect x="-24" y="-43" width="46" height="19" rx="6" fill="url(#design)" stroke="#ffc5b6" />
    <path
      d="M-16-40H15M-19-20l-9 27"
      stroke="#fff"
      opacity=".7"
      strokeLinecap="round"
      strokeWidth="2.5"
    />
  </g>,
  <g transform="rotate(-6 54 47)">
    <path d="M65 52l26 29" stroke="#772604" strokeWidth="17" strokeLinecap="round" />
    <path d="M67 50l26 28" stroke="#ce4508" strokeWidth="15" strokeLinecap="round" />
    <path d="M74 54l19 20" stroke="#ffb366" strokeWidth="5" strokeLinecap="round" />
    <circle cx="46" cy="40" r="33" fill="#772604" />
    <circle cx="48" cy="36" r="33" fill="url(#research)" stroke="#ffd9a4" strokeWidth="1" />
    <circle cx="48" cy="36" r="23" fill="#ce4508" />
    <ellipse cx="49" cy="38" rx="21.8" ry="21" fill="url(#lens)" />
    <path
      d="M34 35q1-10 13-13M22 33Q23 12 45 6"
      stroke="white"
      strokeWidth="3.8"
      opacity=".92"
      strokeLinecap="round"
      fill="none"
    />
    <path d="M72 56l-6 5" stroke="#772604" strokeWidth="4" />
  </g>,
  <g transform="translate(54 45) rotate(13)">
    <path d="M-33-24Q-11-29 0-40q22 12 40 14v34Q38 35 2 48-30 38-34 12Z" fill="#772604" />
    <path
      d="M-36-28Q-14-32-2-42q15 10 36 14V1Q34 27-2 44-36 28-36 2Z"
      fill="url(#test)"
      stroke="#ffd9a4"
      strokeWidth="2"
    />
    <path d="M-30-23Q-14-26-2-35L-1 36Q-28 22-30 2Z" fill="#ffb366" opacity=".46" />
    <path
      d="M-18 2-6 14 17-10"
      fill="none"
      stroke="#772604"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M-19-2-7 10 16-14"
      fill="none"
      stroke="white"
      strokeWidth="9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M-33-12v-14q17-3 31-13" fill="none" stroke="#fff2dc" strokeWidth="2" />
  </g>,
]
export function RoleMark({ i }) {
  return (
    <svg viewBox="0 0 114 98" aria-hidden="true" className="roleArt">
      <defs>
        {[
          ['code', '#ffb366', '#ff6c1e', '#ce4508'],
          ['design', '#ffd891', '#ffa042', '#ce4508'],
          ['research', '#ffd9a4', '#ffa042', '#ce4508'],
          ['test', '#ffd9a4', '#ff6c1e', '#ce4508'],
          ['lens', '#ffb366', '#fff2dc', '#ffb366'],
        ]
          .slice(i, i === 2 ? 5 : i + 1)
          .filter(([id], j) => j === 0 || id === 'lens')
          .map(([id, a, b, c]) => (
            <linearGradient id={id} key={id} x1=".1" y1="0" x2=".8" y2="1">
              <stop stopColor={a} />
              <stop offset=".54" stopColor={b} />
              <stop offset="1" stopColor={c} />
            </linearGradient>
          ))}
      </defs>
      {art[i]}
    </svg>
  )
}
