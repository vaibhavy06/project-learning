import { useEffect, useRef, useState, type FormEvent } from 'react'
import { philosophy, profile } from '../data'
import { useScene, range, eOut } from '../engine/hooks'
import { Magnetic, Roll } from '../components/Chrome'
import { scrollToId, onStage, SCENES } from '../engine/director'

/* Red floods the screen via the diagonal blade; giant words sit behind Dhruvi. */
export function ContactBack() {
  const flood = useRef<HTMLDivElement>(null)
  const words = useRef<HTMLDivElement>(null)

  useEffect(() =>
    onStage((s) => {
      const el = flood.current!
      const isContact = SCENES[s.scene].id === 'contact'
      if (!isContact) {
        el.style.visibility = 'hidden'
        return
      }
      el.style.visibility = 'visible'
      if (s.t <= 0.0001) {
        el.style.clipPath = 'none'
        return
      }
      const skew = 0.2 * s.vh
      const e = -skew + (s.vw + skew * 2) * s.t
      el.style.clipPath = `polygon(0 0, ${e + skew}px 0, ${e - skew}px 100%, 0 100%)`
    }),
    [],
  )

  useScene('contact', ({ enter, p }) => {
    const w = words.current!
    w.style.opacity = String(range(enter, 0.55, 1))
    w.style.transform = `translate3d(0,${(1 - eOut(range(enter, 0.5, 1))) * 18}vh,0) scale(${1 + p * 0.04})`
  })

  return (
    <div className="contact-back" ref={flood}>
      <div className="contact-words" ref={words} aria-hidden>
        <span>LET’S</span>
        <span>BUILD</span>
      </div>
    </div>
  )
}

export default function Contact() {
  const top = useRef<HTMLDivElement>(null)
  const phil = useRef<HTMLDivElement>(null)
  const bottom = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  useScene('contact', ({ enter, p }) => {
    top.current!.style.opacity = String(range(enter, 0.55, 1))
    top.current!.style.transform = `translate3d(0,${(1 - eOut(range(enter, 0.55, 1))) * 8}vh,0)`

    const ph = eOut(range(p, 0.04, 0.42))
    phil.current!.style.opacity = String(Math.min(range(enter, 0.7, 1), 1 - range(p, 0.48, 0.65)) * ph)
    phil.current!.style.transform = `translate3d(0,${(1 - ph) * 8}vh,0)`

    const b = eOut(range(p, 0.28, 0.72))
    bottom.current!.style.opacity = String(b)
    bottom.current!.style.transform = `translate3d(0,${(1 - b) * 10}vh,0)`
  })

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          subject: 'Portfolio contact',
          message: data.get('message'),
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'Something went wrong.')
      setStatus('sent')
      form.reset()
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  return (
    <section id="contact" className="scene" style={{ height: '270vh' }}>
      <div className="sticky contact">
        <div className="contact-top" ref={top}>
          <div className="label mono">06 / GET IN TOUCH</div>
          <h2 className="contact-head">
            LET’S BUILD<br />
            SOMETHING<br />
            MEANINGFUL.
          </h2>
          <p>
            Open to internships, roles, freelance projects and collaborations — especially across web, mobile, healthcare, insurance and AI products.
          </p>
        </div>

        <div className="contact-phil" ref={phil}>
          <blockquote className="phil-quote">“{philosophy.quote}”</blockquote>
          <p className="phil-body">{philosophy.body}</p>
        </div>

        <div className="contact-bottom" ref={bottom}>
          <form className="contact-form" onSubmit={submit}>
            <label className="cf-field">
              <span className="mono">NAME</span>
              <input name="name" required maxLength={200} autoComplete="name" placeholder="Your name" />
            </label>
            <label className="cf-field">
              <span className="mono">EMAIL</span>
              <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" />
            </label>
            <label className="cf-field cf-wide">
              <span className="mono">MESSAGE</span>
              <textarea name="message" required maxLength={5000} rows={4} placeholder="Tell me what you’re building" />
            </label>
            <div className="cf-actions">
              <button className="btn btn-red" type="submit" disabled={status === 'sending'} data-cursor="Send">
                <span className="btn-fill" />
                <Roll>{status === 'sending' ? 'SENDING…' : status === 'sent' ? 'SENT ✓' : 'SEND MESSAGE'}</Roll>
                <span className="btn-arrow">↗</span>
              </button>
              {status === 'sent' && <span className="cf-note mono">Message received — thank you.</span>}
              {status === 'error' && <span className="cf-note mono cf-err">{error}</span>}
            </div>
          </form>

          <div className="contact-row">
            <div className="contact-cta-group">
              <Magnetic strength={0.2}>
                <a
                  className="mail"
                  href={`mailto:${profile.email}`}
                  data-cursor="Hello"
                >
                  SAY HELLO <span>→</span>
                </a>
              </Magnetic>
              <div className="contact-btns">
                <a className="c-pill mono" href={profile.resume} target="_blank" rel="noreferrer">
                  <Roll>RESUME</Roll> ↗
                </a>
                <a className="c-pill mono" href={profile.github} target="_blank" rel="noreferrer">
                  <Roll>VIEW GITHUB</Roll> ↗
                </a>
                <a className="c-pill mono" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Roll>LINKEDIN</Roll> ↗
                </a>
              </div>
            </div>

            <div className="links">
              <a href={`mailto:${profile.email}`} data-cursor="Email">
                <Roll>Email</Roll><i>↗</i>
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" data-cursor="Code">
                <Roll>GitHub</Roll><i>↗</i>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" data-cursor="Connect">
                <Roll>LinkedIn</Roll><i>↗</i>
              </a>
              <a href={profile.instagram} target="_blank" rel="noreferrer" data-cursor="Social">
                <Roll>Instagram</Roll><i>↗</i>
              </a>
            </div>
          </div>

          <footer className="foot mono">
            <span>© 2026 {profile.full} · BCA @ VIPS DELHI</span>
            <button onClick={() => scrollToId('hero')} data-cursor="Top">BACK TO TOP ↑</button>
          </footer>
        </div>
      </div>
    </section>
  )
}
