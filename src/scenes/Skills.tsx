import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { orbitSkills, skillGroups } from '../data'
import { useScene, range, eOut } from '../engine/hooks'
import { onScene } from '../engine/director'

/**
 * A 3D orbit of skills around Vaibhav's portrait. Tags behind him render in the back
 * layer, tags in front render above the canvas — true depth sandwich.
 */
const orbit = { p: 0, vis: 0, mx: 0, my: 0, sx: 0, sy: 0, spin: 0 }
let orbitStarted = false
function startOrbit() {
  if (orbitStarted) return
  orbitStarted = true
  window.addEventListener('pointermove', (e) => {
    orbit.mx = e.clientX / innerWidth - 0.5
    orbit.my = e.clientY / innerHeight - 0.5
  })
  onScene('skills', (s) => {
    orbit.p = s.p
    orbit.vis = s.vis
  })
}

const pts = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const th = Math.PI * (3 - Math.sqrt(5)) * i
    return [Math.cos(th) * r, y * 0.78, Math.sin(th) * r]
  })

function Orbit({ layer }: { layer: 'front' | 'back' }) {
  const els = useRef<HTMLSpanElement[]>([])
  const root = useRef<HTMLDivElement>(null)
  const P = useMemo(() => pts(orbitSkills.length), [])

  useEffect(() => {
    startOrbit()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const tick = (_t: number, dt: number) => {
      if (layer === 'front') {
        if (!reduced) orbit.spin += dt * 0.00018
        orbit.sx += (orbit.mx - orbit.sx) * 0.05
        orbit.sy += (orbit.my - orbit.sy) * 0.05
      }
      if (orbit.vis <= 0) {
        root.current!.style.visibility = 'hidden'
        return
      }
      root.current!.style.visibility = 'visible'
      root.current!.style.opacity = String(orbit.vis)
      const mobile = innerWidth < 820
      const R = mobile ? innerWidth * 0.44 : Math.min(innerWidth * 0.25, innerHeight * 0.44)
      const a = orbit.spin + orbit.p * 4.5 + orbit.sx * 1.1
      const tilt = -0.26 + orbit.sy * 0.45
      const ca = Math.cos(a),
        sa = Math.sin(a),
        ct = Math.cos(tilt),
        st = Math.sin(tilt)
      const grow = eOut(range(orbit.vis, 0, 1))
      P.forEach(([x, y, z], i) => {
        const x1 = x * ca - z * sa
        const z1 = x * sa + z * ca
        const y2 = y * ct - z1 * st
        const z2 = y * st + z1 * ct
        const el = els.current[i]
        const front = z2 > 0
        if ((layer === 'front') !== front) {
          el.style.opacity = '0'
          return
        }
        const persp = 1 / (1.9 - z2 * 0.55)
        const sc = persp * 1.5 * (0.6 + grow * 0.4)
        el.style.opacity = String(layer === 'front' ? 0.58 + z2 * 0.42 : 0.25 + (1 + z2) * 0.48)
        el.style.transform = `translate3d(${x1 * R * grow}px,${y2 * R * grow}px,0) translate(-50%,-50%) scale(${sc})`
      })
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [layer, P])

  return (
    <div className={'orbit orbit-' + layer} ref={root}>
      {orbitSkills.map((s, i) => (
        <span key={s} className="o-tag" ref={(e) => { if (e) els.current[i] = e }}>
          {s}
        </span>
      ))}
    </div>
  )
}

export function SkillsFront() {
  return <Orbit layer="front" />
}

export function SkillsBack() {
  return (
    <>
      <div className="orbit-ellipse" aria-hidden />
      <Orbit layer="back" />
    </>
  )
}

export default function Skills() {
  const head = useRef<HTMLDivElement>(null)
  const groups = useRef<HTMLDListElement>(null)
  const tapes = useRef<HTMLDivElement>(null)
  const t1 = useRef<HTMLDivElement>(null)

  useScene('skills', ({ enter, p, exit }) => {
    const fade = Math.min(1, enter * 1.6) * Math.max(0, 1 - exit * 2.4)
    head.current!.style.opacity = String(fade)
    head.current!.style.transform = `translate3d(0,${(1 - eOut(enter)) * 14}vh,0)`
    groups.current!.style.opacity = String(fade)
    groups.current!.style.transform = `translate3d(0,${(1 - eOut(enter)) * 18}vh,0)`
    tapes.current!.style.opacity = String(Math.min(1, enter * 1.5) * Math.max(0, 1 - exit * 2.4))
    t1.current!.style.transform = `translate3d(${-18 - p * 28}%,0,0)`
  })

  const tape = (orbitSkills.join('  ✦  ') + '  ✦  ').repeat(3)

  return (
    <section id="skills" className="scene" style={{ height: '290vh' }}>
      <div className="sticky">
        <div className="skills-head" ref={head}>
          <div className="label mono"><span className="red">05</span> / THE TOOLKIT</div>
          <h2 className="sec-title">THE<br /><span className="red">TOOLKIT.</span></h2>
        </div>

        <dl className="groups skills-right" ref={groups}>
          {skillGroups.map((g) => (
            <div key={g.k}>
              <dt className="mono">{g.k}</dt>
              <dd>{g.v}</dd>
            </div>
          ))}
        </dl>

        <div className="tapes" ref={tapes}>
          <div className="tape tape-red"><div ref={t1}>{tape}</div></div>
        </div>
      </div>
    </section>
  )
}
