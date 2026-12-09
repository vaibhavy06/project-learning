import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile } from '../data'
import { useScene, range, eOut } from '../engine/hooks'
import { Magnetic, Roll } from '../components/Chrome'
import { scrollToId } from '../engine/director'

/* Giant name that sits BEHIND Vaibhav's portrait (depth sandwich). */
export function HeroBack() {
  const root = useRef<HTMLDivElement>(null)
  const letters = useRef<HTMLSpanElement[]>([])
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      gsap.set(letters.current, { yPercent: 0, rotateX: 0 })
      return
    }
    gsap.set(letters.current, { yPercent: 115, rotateX: -80 })
    const go = () =>
      gsap.to(letters.current, {
        yPercent: 0,
        rotateX: 0,
        duration: 1.5,
        ease: 'expo.out',
        stagger: 0.06,
      })
    window.addEventListener('intro', go, { once: true })
    return () => window.removeEventListener('intro', go)
  }, [])

  useScene('hero', ({ p, exit }) => {
    const el = root.current!
    el.style.opacity = String(1 - range(exit, 0.1, 0.7))
    letters.current.forEach((l, i) => {
      const dir = i % 2 ? 1 : -1
      l.style.translate = `0 ${(p * 1.4 + exit * 12) * dir * (0.55 + i * 0.08)}vh`
    })
    el.style.visibility = exit >= 1 ? 'hidden' : 'visible'
  })

  return (
    <div className="hero-back" ref={root}>
      <div className="giant" aria-hidden>
        {profile.first.split('').map((c, i) => (
          <span key={i} className="g-wrap">
            <span ref={(e) => { if (e) letters.current[i] = e }}>{c}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  const copy = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const c = copy.current!
    const items = c.querySelectorAll('.rv')
    const fades = c.querySelectorAll('.fade')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      gsap.set(items, { yPercent: 0 })
      gsap.set(fades, { opacity: 1, y: 0 })
      return
    }
    gsap.set(items, { yPercent: 110 })
    gsap.set(fades, { opacity: 0, y: 24 })
    const go = () => {
      gsap.to(items, { yPercent: 0, duration: 1.25, ease: 'expo.out', stagger: 0.075, delay: 0.2 })
      gsap.to(fades, { opacity: 1, y: 0, duration: 1.15, ease: 'expo.out', stagger: 0.09, delay: 0.55 })
    }
    window.addEventListener('intro', go, { once: true })
    return () => window.removeEventListener('intro', go)
  }, [])

  useScene('hero', ({ p, exit }) => {
    const c = copy.current!
    c.style.transform = `translate3d(0,${-exit * 26}vh,0)`
    c.style.opacity = String(1 - range(exit, 0.05, 0.55))
    const g = eOut(range(p, 0.12, 0.85))
    c.style.setProperty('--look', String(g))
  })

  return (
    <section id="hero" className="scene" style={{ height: '215vh' }}>
      <div className="sticky">
        <div className="hero-copy" ref={copy}>
          <div className="hero-top-tag mono fade">
            <span className="red">{profile.topLabel}</span>
            <span className="sep">·</span>
            <span>{profile.subLabel}</span>
          </div>

          <h1 className="hero-title">
            <span className="mask"><span className="rv">HELLO,</span></span>
            <span className="mask"><span className="rv">I’M DHRUVI.</span></span>
            <span className="mask"><span className="rv">BUILDING</span></span>
            <span className="mask"><span className="rv red">THINGS THAT</span></span>
            <span className="mask"><span className="rv">MATTER.</span></span>
          </h1>

          <p className="hero-desc fade">
            <span className="hl">{profile.tagline}</span>
          </p>

          <div className="hero-status mono fade">{profile.status}</div>

          <div className="hero-cta fade">
            <Magnetic>
              <button className="btn btn-red" data-cursor="Explore" onClick={() => scrollToId('work')}>
                <span className="btn-fill" />
                <Roll>EXPLORE MY WORK</Roll>
                <span className="btn-arrow">↘</span>
              </button>
            </Magnetic>
            <Magnetic>
              <button className="btn btn-line" data-cursor="Connect" onClick={() => scrollToId('contact')}>
                <span className="btn-fill" />
                <Roll>LET’S CONNECT</Roll>
              </button>
            </Magnetic>
          </div>
        </div>

        <button
          className="scroll-badge"
          onClick={() => scrollToId('about')}
          aria-label="Scroll down to About section"
          data-cursor="Scroll"
        >
          <div className="sb-rot">
            <svg viewBox="0 0 100 100">
              <defs>
                <path id="sb-circle" d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
              </defs>
              <text>
                <textPath href="#sb-circle">SCROLL TO EXPLORE · DHRUVI · </textPath>
              </text>
            </svg>
          </div>
          <div className="sb-arrow">↓</div>
        </button>
      </div>
    </section>
  )
}
