import React from 'react'

function Tree({ x, y, h, c = '#4585e4', stem = '#2254aa', slim = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${h / 100})`}>
      {slim ? (
        <path fill={c} d="M0-100C-8-100-17-43-17-33A17 20 0 0 0 17-33C17-43 8-100 0-100" />
      ) : (
        <path
          fill={c}
          d="M0-100C-15-100-20-79-22-67C-24-55-33-54-33-40C-33-21-18-14-1-14C18-14 32-22 32-39C32-52 25-57 23-68C20-85 16-100 0-100"
        />
      )}
      <path
        d={slim ? 'M0 0V-70M0-29l9-14M0-44l-8-11' : 'M0 0V-72M0-25l17-18M0-44l-12-14M0-51l9-11'}
        strokeWidth="2.4"
        stroke={stem}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  )
}
const series = (n, render) => Array.from({ length: n }, (_, i) => render(i))
function Wing({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path fill="#4776ce" d="M-5 130l15-28h95l11 28z" />
      <path fill="#2253ab" d="M0 128h112v87H0z" />
      <path fill="#ffe4b5" d="M2 135h108v72H2z" />
      <path fill="#efb77f" d="M2 135h108v6H2zM2 171h108v4H2z" />
      <path fill="#fff5da" d="M-2 130h114v5H-2zM1 167h109v5H1zM0 202h110v5H0z" />
      {series(5, (i) => (
        <g key={i} transform={`translate(${i * 20 + 10} 0)`}>
          <path fill="#2b579d" d="M0 163v-14a5 5 0 0 1 10 0v14zM0 198v-14a5 5 0 0 1 10 0v14z" />
          <path fill="#6499e3" d="M1 153h8v10H1zM1 188h8v10H1z" />
          <path stroke="#fff1cc" strokeWidth="1.3" d="M5 144v19m0 16v19M0 151h10M0 186h10" />
          <path stroke="#fff9ea" strokeWidth="3" d="M-2 164h14M-2 199h14" />
        </g>
      ))}
    </g>
  )
}

function Hall() {
  return (
    <g transform="translate(387 0)">
      <Wing x={-159} />
      <Wing x={49} />
      <path fill="#1d4897" d="M-74 209V119l74-34 74 34v90z" />
      <path fill="#fff2cc" d="M-26 112V60h52v52z" />
      <path fill="#fac780" d="M-23 108V62h46v46z" />
      <path fill="#f5a655" d="M-23 62h46v8h-46z" />
      <path stroke="#204a91" strokeWidth="2" d="M0 43V9" />
      <path fill="#3673e9" d="M1 10c11-5 16 6 29 1l-5 6 4 5c-12 4-18-6-28-1z" />
      <path fill="#295fbd" d="M-31 61L0 30l31 31z" />
      <path fill="#19458e" d="M0 30l10 31h21zM-32 59h64v5h-64z" />
      <path fill="#fff4d2" d="M-30 64h60v3h-60z" />
      <circle cy="82" r="12" fill="#fff9e9" stroke="#2454a6" strokeWidth="2.6" />
      <path stroke="#214992" strokeWidth="2.4" strokeLinecap="round" fill="none" d="M0 74v8l6 3" />
      <path fill="#f4bf83" d="M-69 127h138v79H-69z" />
      <path fill="#1f498f" d="M-61 143H61v63H-61z" />
      {[-48, -24, 0, 24, 48].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path fill="#78a7e3" d="M-8 170v-14a8 8 0 0 1 16 0v14z" />
          <path stroke="#234996" strokeWidth="1.5" d="M0 147v23M-9 156H9" />
          <path fill={x === 0 ? '#ffc473' : '#112e6f'} d="M-9 205v-20a9 9 0 0 1 18 0v20z" />
          {x === 0 && <path fill="#27509a" d="M-7 205v-19H7v19H1v-16h-2v16z" />}
        </g>
      ))}
      {series(6, (i) => (
        <g key={i} transform={`translate(${i * 24 - 60} 0)`}>
          <path fill="#fff4d4" d="M-5 143H5l1 59H-6z" />
          <path fill="#f4cf9c" d="M2 143H5l1 59H2z" />
          <path fill="#ffe7b3" d="M-8 142H8v6H-8zM-8 199H8v6H-8z" />
        </g>
      ))}
      <path fill="#e89f65" d="M-73 133H73v11H-73z" />
      <path fill="#fff5da" d="M-76 128H76v10H-76z" />
      <path fill="#ffda98" stroke="#fff5da" strokeWidth="5" d="M-73 130L0 98l73 32z" />
      <path fill="none" stroke="#edac65" strokeWidth="2.4" d="M-47 125l47-20 47 20z" />
      <path fill="#2858a6" d="M-83 128L0 91l83 37-3 5L0 98l-80 35z" />
      <circle cy="117" r="6" fill="#fff8e1" />
      {series(4, (i) => (
        <path
          key={i}
          fill={i % 2 ? '#89afe2' : '#fff2cb'}
          d={`M${-71 - i * 4} ${204 + i * 3}h${142 + i * 8}v3H${-71 - i * 4}z`}
        />
      ))}
    </g>
  )
}
export function Campus() {
  return (
    <svg className="campus" viewBox="0 0 620 236" aria-hidden="true" preserveAspectRatio="xMaxYMax meet">
      <circle cx="282" cy="89" r="54" fill="#ffdb8b" />
      <path
        fill="#fff"
        opacity=".86"
        d="M151 73h110c-4-10-15-11-25-10-4-23-38-23-44 1-14-6-32 1-41 9M441 56h134c-12-9-20-11-33-10-4-18-25-24-36-18-9 3-14 11-17 18-20-7-30 8-48 10M40 144h104c-11-11-17-10-24-10-9-26-44-21-47 1-13-3-22 2-33 9"
      />
      <path
        fill="#b8d7ff"
        d="M62 219v-42h23v-15h26v-24h13v-9h5v9h15v40h13v-63h31v-9h9v9h12v45h20v-19h25v80zM448 210V88h30v22h10V88h24v49h14v-34h18V87h8V75h26v76h14v-33h35v101z"
      />
      <path
        fill="none"
        stroke="#446fc2"
        strokeWidth="2"
        strokeLinecap="round"
        d="M303 47q6-2 10 4 2-7 9-8M468 77q5-2 8 3 3-6 8-6M446 37q6-1 10 4 2-7 9-7"
      />
      <path
        d="M6 108c64 43 96-28 70-29-32-1-1 77 83-13"
        fill="none"
        stroke="#5283e0"
        strokeWidth="1.8"
        strokeDasharray="5 6"
        strokeLinecap="round"
      />
      <g transform="translate(132 39) rotate(-9)">
        <path fill="#458efa" d="M0 13L65 0 30 41l-6-17z" />
        <path fill="#1854c2" d="M24 24l6 17 6-10L65 0z" />
        <path fill="#8ec7ff" d="M24 24L65 0 32 27l-2 14z" />
      </g>
      <path fill="#9bc5fd" d="M0 236q42-45 98-38 25-50 68-19 100-42 159 21l211-46 98 13v69z" />
      <Tree x={189} y={218} h={84} c="#80adf6" />
      <Tree x={217} y={211} h={131} slim c="#5d99ee" />
      <Tree x={547} y={207} h={116} c="#6f9fe7" />
      <Tree x={581} y={203} h={139} slim c="#3f79d3" />
      <Hall />
      <path fill="#83b2fc" d="M18 236q69-25 147-22h421l52 22z" />
      <path fill="#fff1d6" d="M352 216h70l43 20H307z" />
      <Tree x={516} y={216} h={73} c="#ffb345" stem="#a46139" />
      <Tree x={567} y={222} h={106} c="#3b78dc" />
      <Tree x={620} y={226} h={145} c="#2056b2" stem="#103e90" />
      <Tree x={259} y={215} h={78} slim c="#5485d8" />
      <Tree x={191} y={223} h={105} c="#3775d9" />
      <Tree x={139} y={222} h={72} c="#ffba4c" stem="#a16440" />
      <path
        fill="#346ada"
        d="M62 236q16-31 52-22 10-25 45-10 16-19 48 1 24-21 43-1 29-14 47 18l-47 14zM460 230q28-44 63-20 24-23 49-1l52-31v59z"
      />
      <path
        fill="#1e4eae"
        d="M87 236q18-18 43-9 14-26 41-13 20 1 22 11 42-20 64 11zM480 236q40-20 64-10 9-17 33-12 25-26 50-21v43z"
      />
      <g fill="#fff2bd">
        {[
          [155, 224],
          [169, 218],
          [176, 230],
          [212, 230],
          [115, 233],
          [563, 224],
          [581, 230],
          [595, 211],
          [604, 222],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="2.3" />
        ))}
      </g>
    </svg>
  )
}

function Timer() {
  return (
    <>
      <ellipse cx="185" cy="130" rx="100" ry="6" fill="#c2b8f4" />
      <g transform="rotate(-6 180 81)">
        <rect x="107" y="26" width="144" height="93" rx="9" fill="#392e74" />
        <rect x="110" y="26" width="140" height="91" rx="8" fill="#514295" />
        <circle cx="180" cy="30" r="1.5" fill="#ddd4ff" />
        <rect x="116" y="34" width="128" height="76" rx="4" fill="#fbfaff" />
        <path fill="#b2a0f2" d="M116 38q0-4 4-4h120q4 0 4 4v8H116z" />
        {[123, 130, 137].map((x, i) => (
          <circle key={x} cx={x} cy="40" r="2" fill={['#ff865e', '#ffe17c', '#fff'][i]} />
        ))}
        <circle cx="180" cy="78" r="24" fill="#ebe6ff" stroke="#d3c6ff" strokeWidth="4" />
        <circle
          cx="180"
          cy="78"
          r="24"
          stroke="#8060e9"
          strokeWidth="4"
          strokeDasharray="108 160"
          transform="rotate(-90 180 78)"
          fill="none"
          strokeLinecap="round"
        />
        <text
          x="180"
          y="82.5"
          textAnchor="middle"
          fill="#453687"
          fontSize="13.5"
          fontWeight="750"
          fontFamily="Arial"
        >
          25:00
        </text>
        <path fill="#443875" d="M89 115h182c0 7-4 10-10 10H99q-10 0-10-10" />
        <path fill="#8675d9" d="M89 115h182q0 6-8 6H97q-8 0-8-6" />
        <path fill="#b7aaf1" d="M160 115h40l-4 4h-32z" />
      </g>
      <g transform="translate(75 48) rotate(-12)">
        <rect x="0" y="4" width="60" height="43" rx="9" fill="#4e36ab" />
        <rect width="60" height="43" rx="9" fill="#8563f3" />
        <path
          stroke="white"
          fill="none"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20 14l-9 7 9 7M40 14l9 7-9 7M33 10l-7 22"
        />
      </g>
      <g transform="translate(252 100) rotate(12)">
        <path fill="#ac59ad" d="M-4-36h8v10h-8zM16-24l5-7 6 5-5 7z" />
        <rect x="-9" y="-40" width="18" height="7" rx="3" fill="#5e469e" />
        <circle r="30" cx="-2" cy="3" fill="#da674f" />
        <circle r="30" fill="#ff9062" />
        <circle r="24" fill="#fff5dd" />
        {series(12, (i) => (
          <path key={i} d="M0-21v3" transform={`rotate(${i * 30})`} stroke="#e49369" strokeWidth="1.6" />
        ))}
        <path d="M0-15V0l11 6" fill="none" stroke="#533b7e" strokeWidth="3" strokeLinecap="round" />
        <circle r="3.5" fill="#ff7641" />
      </g>
    </>
  )
}

function MapArt() {
  return (
    <>
      <ellipse cx="180" cy="131" rx="111" ry="6" fill="#92d9be" />
      <g transform="rotate(-5 180 83)" strokeLinejoin="round">
        <path
          fill="#4ba38e"
          stroke="#4ba38e"
          strokeWidth="9"
          d="M77 116L99 41l54 12 59-14 51 19 20 73-70-16-62 15z"
        />
        <path
          fill="#fff8d4"
          stroke="#fffcef"
          strokeWidth="8"
          d="M77 112L99 37l54 12 59-14 51 19 20 73-70-16-62 15z"
        />
        <path fill="#8fdaa6" d="M77 112L99 37l54 12-2 77z" />
        <path fill="#b1e6a2" d="M212 35l51 19 20 73-70-16z" />
        <path fill="none" stroke="#47b4d2" strokeWidth="10" d="M120 42q13 40 32 45c21 5 27 21 37 30" />
        <path
          fill="none"
          stroke="#fff"
          strokeWidth="5.5"
          d="M91 65l60 15 61-23 57 17M86 89l66 14 60-23 65 18M126 43l-22 74M242 46l21 75M173 44v76"
        />
        <path fill="#278f84" opacity=".18" d="M153 49l59-14 1 76-62 15z" />
        <path
          fill="none"
          stroke="#156c71"
          strokeLinecap="round"
          strokeWidth="3"
          strokeDasharray="4 6"
          d="M113 100c46-43 53 30 92-22"
        />
        <circle cx="112" cy="100" r="6.5" fill="#fff" stroke="#148980" strokeWidth="4" />
      </g>
      <Tree x={101} y={73} h={51} c="#259e7a" stem="#22635a" slim />
      <Tree x={121} y={67} h={34} c="#51bb82" stem="#22635a" slim />
      <Tree x={251} y={72} h={46} c="#1b8e72" stem="#22635a" slim />
      <ellipse cx="206" cy="80" rx="18" ry="5" fill="#298069" opacity=".4" />
      <g transform="rotate(8 206 80)">
        <path fill="#c95042" d="M204 81q-29-26-29-41a28 28 0 0 1 56 0q0 16-27 41" />
        <path fill="#ff7751" d="M206 80q-26-28-26-41a27 27 0 0 1 54 0q0 14-28 41" />
        <circle cx="207" cy="39" r="12" fill="#fff3d4" />
        <path
          d="M187 33q4-12 16-14"
          stroke="#ffb390"
          strokeLinecap="round"
          fill="none"
          strokeWidth="4"
        />
      </g>
      <g transform="translate(254 110)">
        <circle cy="3" r="23" fill="#164e52" />
        <circle r="23" fill="#246a70" />
        <circle r="19.5" fill="#f8ffec" />
        <path fill="#fc8153" d="M-5-4l15-10-5 17z" />
        <path fill="#226b6d" d="M-5-4L-10 14 5 3z" />
        <circle r="3" fill="white" />
      </g>
    </>
  )
}

function Radio() {
  return (
    <>
      <ellipse cx="180" cy="131" rx="93" ry="6" fill="#f3bf85" />
      <g stroke="#ee9553" strokeWidth="4" strokeLinecap="round">
        {[7, 20, 30, 13, 44, 69, 33, 51, 13, 20, 26, 47, 34, 13, 27, 51, 37, 67, 30, 45, 16, 30, 9].map(
          (h, i) => (
            <path key={i} d={`M${70 + 10 * i} ${79 - h / 2}v${h}`} />
          ),
        )}
      </g>
      <g transform="rotate(12 180 76)">
        <path stroke="#472e52" d="M117 92V78a62 62 0 0 1 126 0v14" fill="none" strokeWidth="12" />
        <path stroke="#774765" d="M117 86V78a62 62 0 0 1 126 0v10" fill="none" strokeWidth="6" />
        <path
          stroke="#e65d29"
          d="M120 57c16-58 104-58 120 0"
          fill="none"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          stroke="#ff903c"
          d="M120 54c18-56 102-56 120 0"
          fill="none"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M127 41c10-19 26-26 42-28"
          stroke="#ffbd6d"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(180 0) scale(${s} 1) rotate(14 61 94)`}>
            <rect x="50" y="60" width="21" height="30" rx="6" fill="#56334f" />
            <rect x="49" y="64" width="24" height="14" rx="5" fill="#ffb155" />
            <rect x="47" y="76" width="35" height="47" rx="16" fill="#e4652b" />
            <rect x="49" y="75" width="28" height="45" rx="13" fill="#ff9c3e" />
            <rect x="64" y="83" width="8" height="27" rx="4" fill="#ffbf63" />
            <rect x="32" y="70" width="24" height="59" rx="11" fill="#3d2a48" />
            <rect x="42" y="72" width="9" height="54" rx="4" fill="#68435b" />
          </g>
        ))}
      </g>
      <g fill="#674469">
        <path d="M61 42v-18l20-5v19h-4V27l-12 3v12z" />
        <ellipse cx="58" cy="42" rx="7" ry="5" />
        <ellipse cx="74" cy="38" rx="7" ry="5" />
      </g>
      <path fill="#f07432" d="M276 36V15q6 7 15 8v6q-5 0-11-4v11a8 6 0 1 1-4 0" />
    </>
  )
}
export function Cover({ id }) {
  const colors = { sprint: '#8d6ce8', cycle: '#29a77d', radio: '#eb8431' }
  return (
    <div className={'cover ' + id}>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <g fill={colors[id]} opacity=".7">
          {[
            [42, 86, 7],
            [301, 54, 8],
            [306, 109, 4],
            [152, 16, 4],
            [75, 120, 4],
          ].map(([x, y, r]) => (
            <path
              key={x}
              transform={`translate(${x} ${y}) scale(${r / 10})`}
              d="M0-11Q1-1 10 0Q1 1 0 11Q-1 1-10 0Q-1-1 0-11"
            />
          ))}
          <circle cx="100" cy="22" r="2.4" />
          <circle cx="321" cy="80" r="2.4" />
        </g>
        <path
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          d="M46 45l6 6m-16 8 10 2m242 61 9 4m-14-91 5-8"
        />
        {id === 'sprint' ? <Timer /> : id === 'cycle' ? <MapArt /> : <Radio />}
      </svg>
    </div>
  )
}
