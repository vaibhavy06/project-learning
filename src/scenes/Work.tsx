import { useEffect, useRef, useState } from 'react'
import { profile, projects, type Project } from '../data'
import { useScene, range, eInOut, eOut } from '../engine/hooks'
import { Roll } from '../components/Chrome'
import { lenis } from '../engine/director'

/* A red perspective floor that rushes forward while Dhruvi's work flies through. */
export function WorkBack() {
  const root = useRef<HTMLDivElement>(null)
  const floor = useRef<HTMLDivElement>(null)
  useScene('work', ({ p, vis }) => {
    root.current!.style.opacity = String(vis)
    root.current!.style.visibility = vis <= 0 ? 'hidden' : 'visible'
    floor.current!.style.backgroundPosition = `0 ${p * 2400}px, 0 0`
  })
  return (
    <div className="work-back" ref={root}>
      <div className="floor-wrap"><div className="floor" ref={floor} /></div>
    </div>
  )
}

function Visual({ project }: { project: Project }) {
  return (
    <div className="vis vis-shot">
      <div className="v-badge mono">{project.kind}</div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={project.image} alt={`${project.name} preview`} loading="lazy" />
    </div>
  )
}

export default function Work() {
  const cards = useRef<HTMLDivElement[]>([])
  const head = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<Project | null>(null)
  const N = projects.length

  useEffect(() => {
    if (selected) {
      lenis?.stop()
    } else {
      lenis?.start()
    }
  }, [selected])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useScene('work', ({ enter, p, exit }) => {
    const raw = range(p, 0.04, 0.96) * (N - 1)
    const base = Math.floor(raw)
    const q = Math.min(N - 1, base + eInOut(raw - base))
    cards.current.forEach((c, i) => {
      if (!c) return
      const d = q - i
      let z, y, rx, op
      if (d <= 0) {
        z = d * 260
        y = d * 2.8
        rx = d * -3.5
        op = Math.max(0, 1 + d * 0.36)
      } else {
        z = d * 880
        y = -d * 12
        rx = d * 26
        op = Math.max(0, 1 - d * 1.8)
      }
      const intro = eOut(range(enter, 0.4, 1))
      const ex = exit
      c.style.transform = `translate3d(${-ex * 40}vw,${y + (1 - intro) * 60}vh,${z}px) rotateX(${rx}deg) rotateY(${(1 - intro) * -25 + ex * -20}deg)`
      c.style.opacity = String(op * Math.min(1, intro * 1.4))
      c.style.zIndex = String(100 - Math.round(Math.abs(d) * 10) + (d > 0 ? -50 : 0))
      c.style.pointerEvents = Math.abs(d) < 0.45 ? 'auto' : 'none'
    })
    const idx = Math.round(q)
    count.current!.textContent = String(idx + 1).padStart(2, '0')
    bar.current!.style.transform = `scaleX(${q / (N - 1)})`
    head.current!.style.opacity = String(Math.min(1, enter * 1.6) * Math.max(0, 1 - exit * 2.4))
  })

  return (
    <section id="work" className="scene" style={{ height: '640vh' }}>
      <div className="sticky">
        <div className="work-head" ref={head}>
          <div>
            <div className="label mono"><span className="red">03</span> / SELECTED WORK</div>
            <h2 className="work-title">IDEAS INTO ENGINEERED <span className="red">REALITY.</span></h2>
          </div>
          <div className="work-meta">
            <div className="work-count">
              <span ref={count}>01</span><span className="of">/ 0{N}</span>
            </div>
            <div className="work-bar"><div ref={bar} /></div>
            <a className="work-all mono" href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" data-cursor="GitHub">
              VIEW ALL REPOS ↗
            </a>
          </div>
        </div>

        <div className="deck">
          {projects.map((pr, i) => (
            <div
              className="card"
              key={pr.no}
              ref={(e) => { if (e) cards.current[i] = e }}
            >
              <div className="card-info">
                <div className="card-top mono">
                  <span className="red">{pr.no} · {pr.tier}</span>
                  <span>{pr.kind}</span>
                </div>
                <h3>{pr.name}</h3>
                <p>{pr.desc}</p>
                <div className="chips">
                  {pr.tech.slice(0, 6).map((t) => <span key={t}>{t}</span>)}
                </div>
                <div className="card-actions">
                  {pr.github && (
                    <a
                      className="card-link"
                      href={pr.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="Code"
                    >
                      <Roll>VIEW SOURCE</Roll> <span>↗</span>
                    </a>
                  )}
                  <button
                    className="card-btn"
                    onClick={() => setSelected(pr)}
                    data-cursor="Case Study"
                  >
                    <Roll>Case Study</Roll> <span>→</span>
                  </button>
                  {pr.live && (
                    <a
                      className="card-link live"
                      href={pr.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="Live"
                    >
                      <Roll>Live Demo</Roll> <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
              {pr.github || pr.live ? (
                <a
                  className="vis-link"
                  href={pr.github || pr.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${pr.name}`}
                  data-cursor="Open"
                >
                  <Visual project={pr} />
                </a>
              ) : (
                <div className="vis-link">
                  <Visual project={pr} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div className="proj-modal" role="dialog" aria-modal="true" aria-label={selected.name}>
          <div className="proj-backdrop" onClick={() => setSelected(null)} />
          <div className="proj-sheet">
            <div className="proj-head">
              <div className="mono red">{selected.no} · {selected.tier}</div>
              <button className="proj-close mono" onClick={() => setSelected(null)} aria-label="Close case study">
                CLOSE [ESC] ×
              </button>
            </div>
            <h3 className="proj-title">{selected.name}</h3>
            <div className="mono proj-kind">{selected.kind}{selected.role ? ` · ROLE: ${selected.role}` : ''}</div>

            <div className="proj-grid">
              <div className="proj-block">
                <h4 className="mono red">01 / OVERVIEW</h4>
                <p>{selected.longDescription}</p>
              </div>
              <div className="proj-block">
                <h4 className="mono red">02 / CAPABILITIES</h4>
                <ul className="proj-features-inline">
                  {selected.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
            </div>

            <div className="chips" style={{ marginTop: 16 }}>
              {selected.tech.map((t) => <span key={t}>{t}</span>)}
            </div>

            <div className="proj-links">
              {selected.github && (
                <a className="btn btn-red" href={selected.github} target="_blank" rel="noopener noreferrer">
                  <span className="btn-fill" />
                  <Roll>VIEW SOURCE</Roll>
                  <span className="btn-arrow">↗</span>
                </a>
              )}
              {selected.live && (
                <a className="btn btn-line" href={selected.live} target="_blank" rel="noopener noreferrer">
                  <span className="btn-fill" />
                  <Roll>{selected.liveLabel || 'Open Live Demo'}</Roll>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
