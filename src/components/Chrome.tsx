import { useEffect, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { onStage, SCENES, scrollToId } from '../engine/director'
import { navItems, profile } from '../data'

/* ───────────────────────── Preloader ───────────────────────── */
export function Preloader({ progress, done }: { progress: number; done: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const num = useRef<HTMLSpanElement>(null)
  const shown = useRef({ v: 0 })

  useEffect(() => {
    gsap.to(shown.current, {
      v: progress * 100,
      duration: 0.5,
      ease: 'power2.out',
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(shown.current.v)).padStart(3, '0')
      },
    })
  }, [progress])

  useEffect(() => {
    if (!done || !root.current) return
    const r = root.current
    const tl = gsap.timeline({ delay: 0.35 })
    gsap.to(shown.current, {
      v: 100,
      duration: 0.35,
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(shown.current.v)).padStart(3, '0')
      },
    })
    tl.to(r.querySelectorAll('.pl-line > *'), { yPercent: -110, duration: 0.75, ease: 'expo.in', stagger: 0.04 })
      .to(r.querySelector('.pl-top'), { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '-=0.1')
      .to(r.querySelector('.pl-bot'), { yPercent: 100, duration: 1.1, ease: 'expo.inOut' }, '<')
      .add(() => window.dispatchEvent(new Event('intro')), '-=0.7')
      .set(r, { display: 'none' })
  }, [done])

  return (
    <div className="preloader" ref={root} aria-hidden={done}>
      <div className="pl-top" />
      <div className="pl-bot" />
      <div className="pl-inner">
        <div className="pl-line mono"><span>Portfolio ©2026 — {profile.full}</span></div>
        <div className="pl-line pl-num"><span ref={num}>000</span></div>
        <div className="pl-line mono"><span>Full-Stack · AI · Products</span></div>
      </div>
    </div>
  )
}

/* ───────────────────────── Cursor ───────────────────────── */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.documentElement.classList.add('has-cursor')
    const p = { x: innerWidth / 2, y: innerHeight / 2 }
    const r = { x: p.x, y: p.y }
    const mv = (e: PointerEvent) => {
      p.x = e.clientX
      p.y = e.clientY
      const t = (e.target as HTMLElement)?.closest?.('[data-cursor]') as HTMLElement | null
      ring.current!.classList.toggle('big', !!t)
      label.current!.textContent = t?.dataset.cursor || ''
    }
    const tick = () => {
      r.x += (p.x - r.x) * 0.16
      r.y += (p.y - r.y) * 0.16
      dot.current!.style.transform = `translate3d(${p.x}px,${p.y}px,0)`
      ring.current!.style.transform = `translate3d(${r.x}px,${r.y}px,0)`
    }
    window.addEventListener('pointermove', mv)
    gsap.ticker.add(tick)
    return () => {
      window.removeEventListener('pointermove', mv)
      gsap.ticker.remove(tick)
    }
  }, [])
  return (
    <>
      <div className="c-dot" ref={dot} aria-hidden />
      <div className="c-ring" ref={ring} aria-hidden><span ref={label} /></div>
    </>
  )
}

/* ───────────────────────── Magnetic ───────────────────────── */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current!
    const inner = el.firstElementChild as HTMLElement
    const xTo = gsap.quickTo(inner, 'x', { duration: 0.6, ease: 'elastic.out(1,0.4)' })
    const yTo = gsap.quickTo(inner, 'y', { duration: 0.6, ease: 'elastic.out(1,0.4)' })
    const mv = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      xTo((e.clientX - (b.left + b.width / 2)) * strength)
      yTo((e.clientY - (b.top + b.height / 2)) * strength)
    }
    const lv = () => { xTo(0); yTo(0) }
    el.addEventListener('pointermove', mv)
    el.addEventListener('pointerleave', lv)
    return () => {
      el.removeEventListener('pointermove', mv)
      el.removeEventListener('pointerleave', lv)
    }
  }, [strength])
  return <div className="magnetic" ref={ref}>{children}</div>
}

/** Text that rolls to a duplicate of itself on hover */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span className="roll-in">
        <span>{children}</span>
        <span aria-hidden>{children}</span>
      </span>
    </span>
  )
}

/* ───────────────────────── HUD & Navigation ───────────────────────── */
export function Hud() {
  const bar = useRef<HTMLDivElement>(null)
  const pct = useRef<HTMLSpanElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let lastScene = -1
    const off = onStage((s) => {
      root.current!.classList.toggle('on-red', SCENES[s.scene].id === 'contact' && (s.t === 0 || s.t > 0.6))
      bar.current!.style.transform = `scaleY(${s.progress})`
      pct.current!.textContent = String(Math.round(s.progress * 100)).padStart(2, '0')
      if (s.scene !== lastScene) {
        lastScene = s.scene
        setActive(s.scene)
      }
    })
    return () => { off() }
  }, [])

  const goTo = (id: string) => {
    setMenuOpen(false)
    scrollToId(id)
  }

  return (
    <div className="hud" ref={root}>
      <header className="hud-top">
        <button className="logo" onClick={() => goTo('hero')} data-cursor="Top" aria-label="Scroll to top">
          {profile.brand}<sup>®</sup>
        </button>

        <nav className="hud-nav" aria-label="Primary navigation">
          {navItems.map((item) => {
            const idx = SCENES.findIndex((s) => s.id === item.id)
            return (
              <button
                key={item.id}
                className={active === idx ? 'on' : ''}
                onClick={() => goTo(item.id)}
              >
                <Roll>{item.label}</Roll>
              </button>
            )
          })}
        </nav>

        <button
          className={'hud-burger mono' + (menuOpen ? ' open' : '')}
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? 'CLOSE ×' : 'MENU +'}
        </button>
      </header>

      {/* Mobile animated drawer */}
      <div className={'mob-menu' + (menuOpen ? ' open' : '')} aria-hidden={!menuOpen}>
        <div className="mob-menu-inner">
          {navItems.map((item, i) => {
            const idx = SCENES.findIndex((s) => s.id === item.id)
            return (
              <button
                key={item.id}
                className={active === idx ? 'on' : ''}
                onClick={() => goTo(item.id)}
              >
                <span className="mono">0{i}</span>
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="hud-br mono">
        <span ref={pct}>00</span>%
        <div className="hud-rail"><div ref={bar} /></div>
      </div>
    </div>
  )
}

export function Grain() {
  return <div className="grain" aria-hidden />
}
