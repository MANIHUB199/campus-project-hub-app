import React, { useEffect, useRef, useState } from 'react'

// An SVG projection lives underneath the canvas so the hero is complete even
// before Three has loaded. No frames run when reduced motion is enabled.
function project(lon, lat) {
  const x = Math.cos(lat) * Math.cos(lon),
    y = Math.sin(lat),
    z = Math.cos(lat) * Math.sin(lon)
  const v = y * 0.963 - z * 0.27
  return [x * 0.89 + v * 0.455, v * 0.89 - x * 0.455].map((n) => (n * 153).toFixed(1)).join(',')
}
const curve = (fn) => Array.from({ length: 101 }, (_, i) => fn((Math.PI * 2 * i) / 100)).join(' ')
const paths = [
  ...Array.from({ length: 15 }, (_, i) => curve((t) => project((Math.PI * i) / 15, t))),
  ...Array.from({ length: 19 }, (_, i) => curve((t) => project(t, ((i - 9) * Math.PI) / 20))),
]
function StaticGlobe() {
  return (
    <svg className="staticGlobe" aria-hidden="true" viewBox="-300 -210 600 420">
      <defs>
        <radialGradient id="sphere">
          <stop stopColor="#fff4e8" />
          <stop offset=".75" stopColor="#ffe1c1" />
          <stop offset=".96" stopColor="#ffac64" />
          <stop offset="1" stopColor="#ff933e" />
        </radialGradient>
        <linearGradient id="net" x1="0%" x2="90%" y1="10%" y2="50%">
          <stop stopColor="#e66e22" />
          <stop offset=".6" stopColor="#b13b00" />
          <stop offset="1" stopColor="#d85f10" />
        </linearGradient>
      </defs>
      <circle r="154" fill="url(#sphere)" />
      <g fill="none" stroke="url(#net)" strokeWidth=".95" opacity=".84">
        {paths.map((points, i) => (
          <polyline points={points} key={i} />
        ))}
      </g>
      {Array.from({ length: 95 }, (_, i) => (
        <circle
          key={i}
          cx={Math.cos(i * 8) * Math.sqrt(i / 95) * 152}
          cy={Math.sin(i * 8) * Math.sqrt(i / 95) * 152}
          r={i % 5 === 0 ? 2 : 1}
          fill="#de5c0c"
        />
      ))}
    </svg>
  )
}
function Orbit() {
  return (
    <svg className="orbit" aria-hidden="true" viewBox="-300 -210 600 420" fill="none">
      <g stroke="#ce5e21" strokeWidth=".9">
        <ellipse rx="233" ry="58" opacity=".45" transform="rotate(-22)" strokeDasharray="3 5" />
        <path d="M-211 97C-194 135-61 95 20 62S221-33 214-82" opacity=".94" />
        <path d="M-110-124C-61-200 142-132 183 65M163 126C130 152 71 149 6 109" opacity=".33" />
      </g>
      {[
        [174, -22],
        [-167, 105],
        [110, -118],
        [-207, 84],
        [183, 61],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="8" fill="#ff720f" opacity=".18" />
          <circle cx={x} cy={y} r={i % 2 ? 2.6 : 3.3} fill="#b74800" />
        </g>
      ))}
    </svg>
  )
}

function styleGlobe(effect, THREE) {
  // Retain Vanta's pointer camera, moving network, spinning wireframe and spokes.
  // Center the sphere in its own responsive hero layer at every aspect ratio.
  const { sphere, camera, cont, cont2, linesMesh, linesMesh2, linesMesh3 } = effect
  camera.fov = 18.6
  camera.updateProjectionMatrix()
  cont.position.set(-10, -24, -21)
  linesMesh.material.opacity = 0.34
  for (const mesh of [linesMesh2, linesMesh3]) {
    mesh.material.transparent = true
    mesh.material.opacity = mesh === linesMesh2 ? 0.46 : 0.18
  }
  cont2.rotation.z = 0.53
  const mesh = new THREE.SphereGeometry(20.8, 32, 20)
  sphere.geometry.dispose()
  sphere.geometry = new THREE.EdgesGeometry(mesh, 0.6)
  mesh.dispose()
  sphere.material.transparent = true
  sphere.material.opacity = 0.94
  const nodes = new THREE.Points(
    sphere.geometry,
    new THREE.PointsMaterial({ color: 0xc94806, size: 0.29, transparent: true, opacity: 0.77 }),
  )
  sphere.add(nodes)
  const surface = new THREE.Mesh(
    new THREE.SphereGeometry(20.55, 64, 48),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying float facing; void main(){vec4 p=modelViewMatrix*vec4(position,1.);facing=max(dot(normalize(normalMatrix*normal),normalize(-p.xyz)),0.);gl_Position=projectionMatrix*p;}',
      fragmentShader:
        'varying float facing; void main(){float rim=pow(1.-facing,2.1);gl_FragColor=vec4(mix(vec3(1.,.91,.77),vec3(1.,.47,.13),rim+.085),.78);}',
    }),
  )
  cont2.add(surface)
  const update = effect.onUpdate.bind(effect)
  effect.onUpdate = () => {
    update()
    camera.lookAt(cont2.position)
    sphere.rotation.y -= 0.0008
  }
}

export default function HeroGlobe() {
  const ref = useRef(null)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const node = ref.current,
      pref = matchMedia('(prefers-reduced-motion: reduce)')
    let generation = 0,
      instance,
      observer
    function stop() {
      generation++
      observer?.disconnect()
      if (instance) {
        const renderer = instance.renderer
        renderer?.domElement.removeEventListener('webglcontextlost', lost)
        instance.destroy()
        instance = null
        renderer?.dispose()
        renderer?.forceContextLoss()
      }
      node.replaceChildren()
    }
    function lost() {
      stop()
      setLive(false)
    }
    async function mount() {
      lost()
      const token = generation
      if (pref.matches) return
      try {
        const probe = document.createElement('canvas')
        const gl = probe.getContext('webgl2') || probe.getContext('webgl')
        if (!gl) return
        gl.getExtension('WEBGL_lose_context')?.loseContext()
        const [THREE, { default: GLOBE }] = await Promise.all([
          import('./globe-three'),
          import('vanta/src/vanta.globe.js'),
        ])
        if (token !== generation) return
        instance = GLOBE({
          THREE,
          el: node,
          color: 0xde550d,
          color2: 0xc9510d,
          backgroundColor: 0xfffcf6,
          backgroundAlpha: 0,
          minHeight: 1,
          minWidth: 1,
          size: 1.15,
          points: 9,
          spacing: 12,
          maxDistance: 18,
          showDots: true,
          scale: 1,
          scaleMobile: Math.max(1, devicePixelRatio / 1.5),
          mouseControls: true,
          mouseCoeffX: 0.42,
          mouseCoeffY: 0.45,
          touchControls: false,
          gyroControls: false,
        })
        if (!instance.sphere) throw new Error('Globe unavailable')
        styleGlobe(instance, THREE)
        instance.renderer.domElement.addEventListener('webglcontextlost', lost)
        observer = new ResizeObserver(() => instance?.resize())
        observer.observe(node)
        setLive(true)
      } catch {
        if (token === generation) lost()
      }
    }
    mount()
    pref.addEventListener('change', mount)
    return () => {
      pref.removeEventListener('change', mount)
      stop()
    }
  }, [])
  return (
    <div aria-hidden="true" className="sky" data-mode={live ? 'webgl' : 'static'}>
      <div className="stars">
        {Array.from({ length: 112 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 127.39) % 100) + '%',
              top: ((i * i * 33.316) % 100) + '%',
              opacity: 0.22 + (i % 7) * 0.11,
            }}
          />
        ))}
      </div>
      <div className="planet">
        {!live && <StaticGlobe />}
        <div className="globeHost" ref={ref} />
        <Orbit />
      </div>
    </div>
  )
}
