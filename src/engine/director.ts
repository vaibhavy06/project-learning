import Lenis from 'lenis'
import gsap from 'gsap'

/**
 * The Director: one rAF loop that owns smooth scrolling and tells every
 * scene (and the portrait stage) where we are. Components subscribe and mutate
 * the DOM directly — no React re-renders while scrolling.
 */

export type SceneConf = {
  id: string
  /** where Vaibhav's portrait stands on screen (0..1 of viewport width) — desktop */
  x: number
  /** size multiplier for the portrait */
  k: number
  /** subtle vertical offset in vh */
  yOff: number
  /** subtle tilt in radians */
  rot: number
  label: string
}

export const SCENES: SceneConf[] = [
  { id: 'hero', x: 0.75, k: 0.94, yOff: 2, rot: 0, label: 'HOME' },
  { id: 'about', x: 0.24, k: 0.9, yOff: 2, rot: -0.015, label: 'ABOUT' },
  { id: 'research', x: 0.76, k: 0.88, yOff: 3, rot: 0.015, label: 'RESEARCH' },
  { id: 'work', x: 0.8, k: 0.82, yOff: 5, rot: 0.02, label: 'WORK' },
  { id: 'journey', x: 0.24, k: 0.9, yOff: 2, rot: -0.015, label: 'JOURNEY' },
  { id: 'skills', x: 0.5, k: 0.92, yOff: 2, rot: 0, label: 'TOOLKIT' },
  { id: 'contact', x: 0.5, k: 0.86, yOff: 4, rot: 0, label: 'CONTACT' },
]

export type SceneState = {
  /** 0 when section top touches viewport bottom → 1 when it reaches the top */
  enter: number
  /** pinned progress 0..1 */
  p: number
  /** 0 → 1 while the section scrolls away */
  exit: number
  /** smooth visibility 0..1 */
  vis: number
}

export type StageState = {
  /** wipe progress between A and B, 0 = only A/B settled */
  t: number
  xA: number
  xB: number
  kA: number
  kB: number
  yA: number
  yB: number
  rA: number
  rB: number
  pA: number
  pB: number
  scene: number
  progress: number
  y: number
  velocity: number
  vw: number
  vh: number
  mobile: boolean
  time: number
}

type SceneCb = (s: SceneState) => void
type StageCb = (s: StageState) => void

const sceneSubs = new Map<string, Set<SceneCb>>()
const stageSubs = new Set<StageCb>()
const metrics: { top: number; h: number }[] = SCENES.map(() => ({ top: 0, h: 0 }))

export let lenis: Lenis | null = null

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeIO = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2

export function onScene(id: string, cb: SceneCb) {
  if (!sceneSubs.has(id)) sceneSubs.set(id, new Set())
  sceneSubs.get(id)!.add(cb)
  return () => {
    sceneSubs.get(id)!.delete(cb)
  }
}

export function onStage(cb: StageCb) {
  stageSubs.add(cb)
  return () => {
    stageSubs.delete(cb)
  }
}

export function measure() {
  SCENES.forEach((s, i) => {
    const el = document.getElementById(s.id)
    if (!el) return
    const r = el.getBoundingClientRect()
    metrics[i].top = r.top + window.scrollY
    metrics[i].h = r.height
  })
}

export const stage: StageState = {
  t: 0,
  xA: 0.72,
  xB: 0.72,
  kA: 1,
  kB: 1,
  yA: 0,
  yB: 0,
  rA: 0,
  rB: 0,
  pA: 0,
  pB: 0,
  scene: 0,
  progress: 0,
  y: 0,
  velocity: 0,
  vw: 1,
  vh: 1,
  mobile: false,
  time: 0,
}

let lastY = 0

function tick(time: number) {
  const y = lenis ? lenis.animatedScroll : window.scrollY
  const vel = clamp((y - lastY) * 0.04, -1, 1)
  lastY = y
  const vh = window.innerHeight
  const vw = window.innerWidth
  const mobile = vw < 820

  // scenes
  SCENES.forEach((s, i) => {
    const subs = sceneSubs.get(s.id)
    if (!subs || !subs.size) return
    const { top, h } = metrics[i]
    const enter = clamp((y - (top - vh)) / vh)
    const p = clamp((y - top) / Math.max(1, h - vh))
    const exit = clamp((y - (top + h - vh)) / vh)
    const vis = clamp(Math.min(enter * 1.6, 1 - exit * 2.2))
    const st = { enter, p, exit, vis }
    subs.forEach((cb) => cb(st))
  })

  // stage transitions with diagonal blade wipe
  const lead = 0.78 * vh
  const span = 0.62 * vh
  let idx = 0
  for (let i = 0; i < SCENES.length; i++) if (y >= metrics[i].top - lead) idx = i
  const cur = metrics[idx]
  const pCur = clamp((y - cur.top) / Math.max(1, cur.h - vh))
  let t = 0
  let a = idx
  const b = idx
  if (idx > 0) {
    t = clamp((y - (cur.top - lead)) / span)
    if (t < 1) a = idx - 1
  }
  const pickX = (i: number) => (mobile ? 0.5 : SCENES[i].x)
  const pickK = (i: number) => SCENES[i].k * (mobile ? 0.72 : 1)
  const pickY = (i: number) => (mobile ? 6 : SCENES[i].yOff)

  stage.t = a === b ? 0 : easeIO(t)
  stage.xA = pickX(a)
  stage.xB = pickX(b)
  stage.kA = pickK(a)
  stage.kB = pickK(b)
  stage.yA = pickY(a)
  stage.yB = pickY(b)
  stage.rA = SCENES[a].rot
  stage.rB = SCENES[b].rot
  stage.pA = a === b ? pCur : 1
  stage.pB = pCur
  stage.scene = idx
  const max = document.documentElement.scrollHeight - vh
  stage.progress = clamp(y / Math.max(1, max))
  stage.y = y
  stage.velocity = vel
  stage.vw = vw
  stage.vh = vh
  stage.mobile = mobile
  stage.time = time
  stageSubs.forEach((cb) => cb(stage))
}

let started = false
export function startDirector() {
  if (started) return
  started = true
  history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  lenis = new Lenis({
    lerp: reduced ? 1 : 0.075,
    smoothWheel: !reduced,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.4,
  })
  lenis.stop()
  gsap.ticker.add((time) => {
    lenis!.raf(time * 1000)
    tick(time)
  })
  gsap.ticker.lagSmoothing(0)
  measure()
  const ro = new ResizeObserver(() => measure())
  ro.observe(document.body)
  window.addEventListener('resize', measure)
  document.fonts?.ready.then(measure)
}

export function scrollToId(id: string) {
  const i = SCENES.findIndex((s) => s.id === id)
  if (i < 0 || !lenis) return
  const target = metrics[i].top + (id === 'hero' ? 0 : window.innerHeight * 0.05)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  lenis.scrollTo(target, {
    duration: reduced ? 0.2 : 2.0,
    easing: (t) => 1 - Math.pow(1 - t, 4),
  })
}

export { clamp, easeIO }
