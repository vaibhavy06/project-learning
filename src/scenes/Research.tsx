import { useRef } from 'react'
import { research } from '../data'
import { useScene, range, eOut } from '../engine/hooks'

/* Subtle radial telemetry / neural grid behind Vaibhav during Research */
export function ResearchBack() {
  const root = useRef<HTMLDivElement>(null)
  const rays = useRef<HTMLDivElement>(null)
  useScene('research', ({ p, vis }) => {
    root.current!.style.opacity = String(vis)
    root.current!.style.visibility = vis <= 0 ? 'hidden' : 'visible'
    rays.current!.style.transform = `translate(-50%,-50%) rotate(${p * 45}deg)`
  })
  return (
    <div className="awards-back" ref={root}>
      <div className="rays" ref={rays} />
    </div>
  )
}

export default function Research() {
  const head = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const nodes = useRef<HTMLSpanElement[]>([])

  useScene('research', ({ enter, p, exit }) => {
    const fade = Math.min(1, enter * 1.6) * Math.max(0, 1 - exit * 2.4)
    head.current!.style.opacity = String(fade)
    head.current!.style.transform = `translate3d(0,${(1 - eOut(enter)) * 14 - exit * 12}vh,0)`

    const cp = eOut(range(p, 0.08, 0.45))
    card.current!.style.opacity = String(Math.min(1, enter * 1.4) * Math.max(0, 1 - exit * 2.4))
    card.current!.style.transform = `translate3d(0,${(1 - cp) * 8 - exit * 10}vh,0)`

    nodes.current.forEach((el, i) => {
      const t = eOut(range(p, 0.22 + i * 0.04, 0.48 + i * 0.04))
      el.style.opacity = String((0.25 + t * 0.75) * Math.max(0, 1 - exit * 2.4))
      el.style.transform = `translate3d(0,${(1 - t) * 14}px,0)`
    })
  })

  return (
    <section id="research" className="scene" style={{ height: '250vh' }}>
      <div className="sticky">
        <div className="research-col">
          <div ref={head}>
            <div className="label mono">
              <span className="red">{research.label.split(' ')[0]}</span> {research.label.slice(2)}
            </div>
            <h2 className="sec-title">
              BEYOND<br />
              THE OBVIOUS.<br />
              <span className="red">BUILT TO MATTER.</span>
            </h2>
          </div>

          <div className="research-card" ref={card}>
            <div className="rc-top">
              <div>
                <div className="mono red">{research.affiliation}</div>
                <h3>{research.domain}</h3>
              </div>
              <svg className="synapse-svg" viewBox="0 0 180 80" aria-hidden>
                <line x1="16" y1="20" x2="72" y2="40" />
                <line x1="16" y1="60" x2="72" y2="40" />
                <line x1="72" y1="40" x2="128" y2="20" />
                <line x1="72" y1="40" x2="128" y2="60" />
                <line x1="128" y1="20" x2="164" y2="40" />
                <line x1="128" y1="60" x2="164" y2="40" />
                <circle cx="16" cy="20" r="4" />
                <circle cx="16" cy="60" r="4" />
                <circle cx="72" cy="40" r="6" className="hot" />
                <circle cx="128" cy="20" r="4.5" />
                <circle cx="128" cy="60" r="4.5" />
                <circle cx="164" cy="40" r="5" className="hot" />
              </svg>
            </div>
            <p className="rc-desc">{research.description}</p>
            <p className="rc-note mono">{research.distinction}</p>
          </div>

          <div className="research-interests">
            <div className="mono ri-label">AREAS OF EXPLORATION &amp; INTEREST</div>
            <div className="ri-grid">
              {research.interests.map((item, i) => (
                <span
                  key={item}
                  className="ri-node"
                  ref={(e) => { if (e) nodes.current[i] = e }}
                >
                  <i />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
