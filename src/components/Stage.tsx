import { useEffect, useRef } from 'react'
import { onStage, SCENES, type StageState } from '../engine/director'
import { portraitImg, portraitLoaded } from '../engine/frames'

/**
 * Fixed full-screen canvas that paints Vaibhav's transparent portrait with
 * smooth entrance, subtle breathing float, cursor parallax, scroll-linked
 * position/scale/parallax, and the signature diagonal blade wipe between scenes.
 */
export default function Stage() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current!
    const ctx = cv.getContext('2d')!
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 }
    const entrance = { y: 80, alpha: 0, scale: 0.94, active: false }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onIntro = () => {
      entrance.active = true
    }
    window.addEventListener('intro', onIntro, { once: true })

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(window.innerWidth * dpr)
      cv.height = Math.round(window.innerHeight * dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const mm = (e: PointerEvent) => {
      mouse.x = e.clientX / window.innerWidth - 0.5
      mouse.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', mm)

    const drawPortrait = (
      xFrac: number,
      k: number,
      yOffVh: number,
      rotBase: number,
      pLocal: number,
      s: StageState,
      dx = 0,
      alphaMul = 1,
    ) => {
      if (!portraitImg || !portraitLoaded) return
      const iw = portraitImg.naturalWidth || portraitImg.width
      const ih = portraitImg.naturalHeight || portraitImg.height
      if (!iw || !ih) return

      // Target height & aspect-preserving width with viewport bounds
      const aspect = iw / ih
      const maxDesktopW = s.vw < 1200 ? s.vw * 0.44 : s.vw * 0.46
      let drawH = s.mobile ? s.vh * 0.56 * (k / 0.72) : s.vh * 0.84 * k
      let drawW = drawH * aspect
      if (s.mobile && drawW > s.vw * 0.9) {
        drawW = s.vw * 0.9
        drawH = drawW / aspect
      } else if (!s.mobile && drawW > maxDesktopW) {
        drawW = maxDesktopW
        drawH = drawW / aspect
      }

      // Subtle scroll-linked scale breath
      const scrollScale = 1 - pLocal * 0.04
      drawH *= scrollScale * entrance.scale
      drawW *= scrollScale * entrance.scale

      // Subtle continuous breathing / floating motion (disabled if reduced motion)
      const t = s.time
      const floatY = reduced ? 0 : Math.sin(t * 1.15) * 6 + Math.cos(t * 0.7) * 3
      const floatX = reduced ? 0 : Math.sin(t * 0.65) * 4
      const floatRot = reduced ? 0 : Math.sin(t * 0.85) * 0.012

      // Cursor parallax (desktop only)
      const mx = s.mobile || reduced ? 0 : mouse.sx * 18
      const my = s.mobile || reduced ? 0 : mouse.sy * 8
      const mRot = s.mobile || reduced ? 0 : mouse.sx * 0.025

      // Scroll-linked subtle parallax
      const scrollYShift = pLocal * (s.mobile ? 12 : 24)
      const cx = xFrac * s.vw + dx + floatX + mx
      const bottomY = s.vh + (yOffVh / 100) * s.vh + entrance.y + floatY + my + scrollYShift

      ctx.save()
      ctx.globalAlpha = Math.max(0, Math.min(1, entrance.alpha * alphaMul))
      ctx.translate(cx * dpr, bottomY * dpr)
      ctx.rotate(rotBase + floatRot + mRot + s.velocity * 0.015)

      // Subtle soft shadow behind cutout for depth on white paper
      if (SCENES[s.scene]?.id !== 'contact') {
        ctx.shadowColor = 'rgba(13, 13, 13, 0.14)'
        ctx.shadowBlur = 32 * dpr
        ctx.shadowOffsetX = -8 * dpr
        ctx.shadowOffsetY = 10 * dpr
      }

      ctx.drawImage(
        portraitImg,
        (-drawW / 2) * dpr,
        -drawH * dpr,
        drawW * dpr,
        drawH * dpr,
      )
      ctx.restore()
    }

    const render = (s: StageState) => {
      mouse.sx += (mouse.x - mouse.sx) * 0.06
      mouse.sy += (mouse.y - mouse.sy) * 0.06

      if (entrance.active) {
        entrance.y += (0 - entrance.y) * (reduced ? 0.4 : 0.08)
        entrance.alpha += (1 - entrance.alpha) * (reduced ? 0.4 : 0.09)
        entrance.scale += (1 - entrance.scale) * (reduced ? 0.4 : 0.08)
      }

      const W = cv.width
      const H = cv.height
      ctx.clearRect(0, 0, W, H)
      ctx.imageSmoothingQuality = 'high'

      if (!portraitImg || !portraitLoaded) return

      // On work/skills mobile, slightly dim portrait behind dense cards so text stays crisp
      const scId = SCENES[s.scene]?.id
      const mobileDim = s.mobile && (scId === 'work' || scId === 'research') ? 0.28 : 1

      if (s.t <= 0.0001) {
        drawPortrait(s.xB, s.kB, s.yB, s.rB, s.pB, s, 0, mobileDim)
        return
      }

      // ── graceful diagonal "blade" wipe between two scene compositions ──
      const t = s.t
      const skew = 0.2 * s.vh
      const e = -skew + (s.vw + skew * 2) * t

      // outgoing composition (right of blade)
      ctx.save()
      ctx.beginPath()
      ctx.moveTo((e + skew) * dpr, 0)
      ctx.lineTo(W, 0)
      ctx.lineTo(W, H)
      ctx.lineTo((e - skew) * dpr, H)
      ctx.closePath()
      ctx.clip()
      drawPortrait(s.xA, s.kA, s.yA, s.rA, s.pA, s, t * 50, (1 - t * 0.35) * mobileDim)
      ctx.restore()

      // incoming composition (left of blade)
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo((e + skew) * dpr, 0)
      ctx.lineTo((e - skew) * dpr, H)
      ctx.lineTo(0, H)
      ctx.closePath()
      ctx.clip()
      drawPortrait(s.xB, s.kB, s.yB, s.rB, s.pB, s, -(1 - t) * 50, mobileDim)
      ctx.restore()

      // the signature glowing blade
      const toContact = scId === 'contact'
      const col = toContact ? '255,255,255' : '255,31,31'
      const g = ctx.createLinearGradient((e - 60) * dpr, 0, (e + 10) * dpr, 0)
      g.addColorStop(0, `rgba(${col},0)`)
      g.addColorStop(1, `rgba(${col},0.22)`)
      ctx.save()
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo((e + skew - 90) * dpr, 0)
      ctx.lineTo((e + skew) * dpr, 0)
      ctx.lineTo((e - skew) * dpr, H)
      ctx.lineTo((e - skew - 90) * dpr, H)
      ctx.fill()
      ctx.strokeStyle = `rgb(${col})`
      ctx.lineWidth = 3 * dpr
      ctx.shadowColor = `rgba(${col},0.9)`
      ctx.shadowBlur = 24 * dpr
      ctx.beginPath()
      ctx.moveTo((e + skew) * dpr, 0)
      ctx.lineTo((e - skew) * dpr, H)
      ctx.stroke()
      ctx.restore()
    }

    const off = onStage(render)
    return () => {
      off()
      window.removeEventListener('intro', onIntro)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', mm)
    }
  }, [])

  return <canvas ref={ref} className="stage" aria-hidden />
}
