import { useRef } from 'react'
import { featuredExperience, journey } from '../data'
import { useScene, range, eOut } from '../engine/hooks'
import Odometer, { type OdoHandle } from '../components/Odometer'

/* A colossal outlined year rolls 2025 → 2026 behind Vaibhav. */
export function JourneyBack() {
  const root = useRef<HTMLDivElement>(null)
  const odo = useRef<OdoHandle>(null)
  useScene('journey', ({ p, vis, enter, exit }) => {
    root.current!.style.opacity = String(vis)
    root.current!.style.visibility = vis <= 0 ? 'hidden' : 'visible'
    root.current!.style.transform = `translate3d(0,${(1 - eOut(enter)) * 20 - exit * 20}vh,0)`
    odo.current?.set(2025 + range(p, 0.05, 0.9) * 1)
  })
  return (
    <div className="journey-back" ref={root}>
      <Odometer ref={odo} digits={4} pad className="year-odo" />
    </div>
  )
}

export default function Journey() {
  const items = useRef<HTMLDivElement[]>([])
  const line = useRef<SVGPathElement>(null)
  const head = useRef<HTMLDivElement>(null)
  const expCard = useRef<HTMLDivElement>(null)
  const N = journey.length

  useScene('journey', ({ enter, p, exit }) => {
    const fadeOut = Math.max(0, 1 - exit * 2.4)
    const lp = range(p, 0.0, 0.85)
    line.current!.style.strokeDashoffset = String(1 - lp)
    head.current!.style.opacity = String(Math.min(1, enter * 1.6) * fadeOut)
    head.current!.style.transform = `translate3d(0,${(1 - eOut(enter)) * 10}vh,0)`

    const ep = eOut(range(enter, 0.45, 1))
    expCard.current!.style.opacity = String(ep * fadeOut)
    expCard.current!.style.transform = `translate3d(0,${(1 - ep) * 6}vh,0)`

    items.current.forEach((el, i) => {
      const k = N - 1 - i
      const t = eOut(range(lp, k / N - 0.05, k / N + 0.18))
      el.style.opacity = String((0.08 + t * 0.92) * fadeOut)
      el.style.transform = `perspective(900px) translate3d(${(1 - t) * 6}vw,0,0) rotateY(${(1 - t) * -55}deg)`
      el.classList.toggle('on', t > 0.95 && k === Math.min(N - 1, Math.floor(lp * N)))
    })
  })

  return (
    <section id="journey" className="scene" style={{ height: '270vh' }}>
      <div className="sticky">
        <div className="journey-col">
          <div ref={head}>
            <div className="label mono"><span className="red">04</span> / EXPERIENCE</div>
            <h2 className="sec-title">THE JOURNEY<br />IS JUST<br /><span className="red">BEGINNING.</span></h2>
          </div>

          {/* Prominent GSSoC Internship Card */}
          <article className="exp-card" ref={expCard}>
            <div className="exp-top">
              <div className="exp-brand">
                <span className="exp-badge">{featuredExperience.badge}</span>
                <div>
                  <div className="mono exp-cat">{featuredExperience.category}</div>
                  <h3>{featuredExperience.organization}</h3>
                </div>
              </div>
              <span className="exp-role mono">{featuredExperience.position}</span>
            </div>
            <p className="exp-desc">{featuredExperience.description}</p>
          </article>

          <div className="timeline">
            <svg className="tl-line" viewBox="0 0 10 100" preserveAspectRatio="none">
              <path d="M5,100 L5,0" pathLength={1} ref={line} />
            </svg>
            {journey.map((j, i) => (
              <div className="tl-item" key={j.title} ref={(e) => { if (e) items.current[i] = e }}>
                <span className="tl-node" />
                <div className="tl-year mono">{j.tag}</div>
                <h4>{j.title}</h4>
                <div className="tl-org">{j.org}</div>
                <p>{j.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
