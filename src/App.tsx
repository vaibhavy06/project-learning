import { useEffect, useState } from 'react'
import { startDirector, lenis } from './engine/director'
import { loadPortrait } from './engine/frames'
import Stage from './components/Stage'
import { Preloader, Cursor, Hud, Grain } from './components/Chrome'
import Hero, { HeroBack } from './scenes/Hero'
import About, { AboutBack } from './scenes/About'
import Research, { ResearchBack } from './scenes/Research'
import Work, { WorkBack } from './scenes/Work'
import Journey, { JourneyBack } from './scenes/Journey'
import Skills, { SkillsBack, SkillsFront } from './scenes/Skills'
import Contact, { ContactBack } from './scenes/Contact'

export default function App() {
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    startDirector()
    const t0 = performance.now()
    loadPortrait(setProgress).then(() => {
      const wait = Math.max(0, 900 - (performance.now() - t0))
      setTimeout(() => setReady(true), wait)
    })
    const onIntro = () => lenis?.start()
    window.addEventListener('intro', onIntro)
    return () => window.removeEventListener('intro', onIntro)
  }, [])

  return (
    <>
      {/* z0 — paper + things that live BEHIND Vaibhav */}
      <div className="layer-back" aria-hidden>
        <AboutBack />
        <ResearchBack />
        <WorkBack />
        <JourneyBack />
        <ContactBack />
        <SkillsBack />
        <HeroBack />
      </div>

      {/* z1 — Vaibhav's transparent portrait, scroll-linked & floating */}
      <Stage />

      {/* z2 — things that float IN FRONT of Vaibhav */}
      <div className="layer-front" aria-hidden>
        <SkillsFront />
      </div>

      {/* z3 — editorial content */}
      <main>
        <Hero />
        <About />
        <Research />
        <Work />
        <Journey />
        <Skills />
        <Contact />
      </main>

      <Hud />
      <Cursor />
      <Grain />
      <Preloader progress={progress} done={ready} />
    </>
  )
}
