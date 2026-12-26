import { useEffect, useRef, useState } from 'react'
import { gsap, finePointerQuery, motionQuery } from '../lib/gsap'

/**
 * A small ink dot with a trailing ring. Grows over links and shows "View" over
 * project images. Only on devices with a real mouse and with motion allowed.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(`${finePointerQuery} and ${motionQuery}`)
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return
    document.documentElement.classList.add('has-cursor')
    const d = dot.current
    const r = ring.current
    const dx = gsap.quickTo(d, 'x', { duration: 0.12, ease: 'power3' })
    const dy = gsap.quickTo(d, 'y', { duration: 0.12, ease: 'power3' })
    const rx = gsap.quickTo(r, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(r, 'y', { duration: 0.45, ease: 'power3' })

    const move = (e: PointerEvent) => {
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
      gsap.to([d, r], { autoAlpha: 1, duration: 0.3, overwrite: 'auto' })
    }
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null
      const view = t?.closest('[data-cursor="view"]')
      const link = t?.closest('a, button, [data-cursor="link"]')
      r.classList.toggle('is-view', Boolean(view))
      r.classList.toggle('is-link', Boolean(link) && !view)
      d.classList.toggle('is-hidden', Boolean(view))
    }
    const leave = () => gsap.to([d, r], { autoAlpha: 0, duration: 0.3 })

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.removeEventListener('pointerleave', leave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true">
        <span className="cursor-ring__c">
          <span>View</span>
        </span>
      </div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  )
}
