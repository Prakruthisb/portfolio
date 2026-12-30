import type { RefObject } from 'react'
import { gsap, ScrollTrigger, useGSAP, finePointerQuery, motionQuery } from '../lib/gsap'

/**
 * Every scroll and intro animation on the page. All of it lives inside a
 * motion-allowed media query: with reduced motion nothing is hidden or moved,
 * and content shows as plain, static HTML.
 */
export function useSiteAnimations(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(motionQuery, () => {
        const q = gsap.utils.selector(scope)

        // ---------- Intro ----------
        const intro = gsap.timeline({ defaults: { ease: 'expo.out' } })
        intro
          .from(q('.hero__name .ch'), { yPercent: 105, rotate: 6, opacity: 0, duration: 1.3, stagger: 0.055 })
          .from(q('[data-portrait]'), { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 8px 8px)', duration: 1.4 }, 0.15)
          .from(q('[data-portrait] img'), { scale: 1.25, duration: 1.8 }, 0.15)
          .from(q('.hero__statement .wi'), { yPercent: 110, duration: 1.1, stagger: 0.025 }, 0.45)
          .from(q('[data-hero-fade]'), { y: 30, opacity: 0, duration: 1.1 }, 0.75)
          .from(q('[data-badge]'), { scale: 0, rotate: -120, duration: 1.2, ease: 'back.out(1.6)' }, 0.9)
          .from(q('.portrait figcaption'), { opacity: 0, duration: 0.8 }, 1.1)
          .from(q('[data-nav]'), { y: -20, opacity: 0, duration: 0.9 }, 0.2)

        // Portrait drifts a little slower than the page.
        gsap.to(q('[data-portrait] img'), {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: q('.hero')[0], start: 'top top', end: 'bottom top', scrub: true },
        })

        // ---------- Headings rise word by word ----------
        q('[data-split]').forEach((el) => {
          if (el.closest('.hero')) return
          gsap.from(el.querySelectorAll('.wi'), {
            yPercent: 110,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          })
        })

        // ---------- Generic fade-up ----------
        ScrollTrigger.batch(q('[data-reveal]'), {
          start: 'top 88%',
          once: true,
          onEnter: (els) => gsap.from(els, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.08, overwrite: true }),
        })

        // ---------- Image plates: open from a cropped frame, then parallax ----------
        q('[data-plate]').forEach((plate) => {
          gsap.from(plate, {
            clipPath: 'inset(14% 8% 14% 8% round 6px)',
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: { trigger: plate, start: 'top 85%', once: true },
          })
          const inner = plate.querySelector('[data-parallax]')
          if (inner) {
            gsap.fromTo(
              inner,
              { yPercent: -4 },
              { yPercent: 4, ease: 'none', scrollTrigger: { trigger: plate, start: 'top bottom', end: 'bottom top', scrub: true } },
            )
          }
        })

        // ---------- Experience bullets slide in one by one ----------
        const list = q('.experience__list')[0]
        if (list) {
          gsap.from(list.querySelectorAll('li'), {
            x: -40,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.18,
            scrollTrigger: { trigger: list, start: 'top 85%', once: true },
          })
        }

        // ---------- Number counters ----------
        q('[data-count]').forEach((el) => {
          const to = Number(el.dataset.count)
          const decimals = Number(el.dataset.decimals ?? 0)
          const suffix = el.dataset.suffix ?? ''
          const state = { v: 0 }
          gsap.to(state, {
            v: to,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => {
              el.textContent = `${state.v.toFixed(decimals)}${suffix}`
            },
          })
        })

        // ---------- Chart line draws itself ----------
        q('.draw').forEach((path) => {
          gsap.fromTo(
            path,
            { strokeDasharray: 1, strokeDashoffset: 1 },
            { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: path, start: 'top 85%', end: 'top 35%', scrub: 0.6 } },
          )
        })
        q('.ring').forEach((ring) => {
          gsap.from(ring, {
            rotate: -140,
            scale: 0.6,
            opacity: 0,
            transformOrigin: '450px 150px',
            duration: 1.6,
            ease: 'expo.out',
            scrollTrigger: { trigger: ring, start: 'top 85%', once: true },
          })
        })

        // ---------- Fraud field: transactions settle in ----------
        q('.tx').forEach((dot, i) => {
          gsap.from(dot, {
            opacity: 0,
            y: -30,
            duration: 0.8,
            delay: (i % 12) * 0.03,
            ease: 'power2.out',
            scrollTrigger: { trigger: dot.closest('svg'), start: 'top 80%', once: true },
          })
        })

        // ---------- "How I work" quote lights up word by word ----------
        const quote = q('[data-scrub-words]')[0]
        if (quote) {
          gsap.fromTo(
            quote.querySelectorAll('.sw'),
            { opacity: 0.16 },
            {
              opacity: 1,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: { trigger: quote, start: 'top 80%', end: 'bottom 45%', scrub: true },
            },
          )
        }

        // ---------- Marquee: endless loop that reacts to scroll speed ----------
        const track = q('[data-marquee-track]')[0]
        if (track) {
          const loop = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 })
          const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3' })
          let resetTimer = 0
          ScrollTrigger.create({
            trigger: track,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              const v = self.getVelocity()
              const dir = self.direction
              gsap.to(loop, { timeScale: dir * Math.min(1 + Math.abs(v) / 250, 6), duration: 0.3, overwrite: true })
              skewTo(gsap.utils.clamp(-8, 8, v / -300))
              window.clearTimeout(resetTimer)
              resetTimer = window.setTimeout(() => {
                gsap.to(loop, { timeScale: dir, duration: 1.2 })
                skewTo(0)
              }, 140)
            },
          })
        }

        // ---------- Scroll progress ----------
        gsap.fromTo(
          '.progress',
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } },
        )

        // ---------- Header hides on the way down, returns on the way up ----------
        const nav = q('[data-nav]')[0]
        if (nav) {
          const show = gsap.quickTo(nav, 'yPercent', { duration: 0.45, ease: 'power3' })
          ScrollTrigger.create({
            start: 120,
            end: 'max',
            onUpdate: (self) => show(self.direction === 1 ? -110 : 0),
            onLeaveBack: () => show(0),
          })
        }
      })

      // ---------- Magnetic buttons (mouse only) ----------
      mm.add(`${motionQuery} and ${finePointerQuery}`, () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-magnetic]', scope.current)
        const cleanups = items.map((el) => {
          const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
          const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect()
            xTo((e.clientX - (r.left + r.width / 2)) * 0.35)
            yTo((e.clientY - (r.top + r.height / 2)) * 0.35)
          }
          const leave = () => {
            xTo(0)
            yTo(0)
          }
          el.addEventListener('pointermove', move)
          el.addEventListener('pointerleave', leave)
          return () => {
            el.removeEventListener('pointermove', move)
            el.removeEventListener('pointerleave', leave)
          }
        })
        // Project images tilt towards the mouse.
        const plates = gsap.utils.toArray<HTMLElement>('[data-plate]', scope.current)
        const tiltCleanups = plates.map((el) => {
          gsap.set(el, { transformPerspective: 900 })
          const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3' })
          const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3' })
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect()
            ry(((e.clientX - r.left) / r.width - 0.5) * 8)
            rx(((e.clientY - r.top) / r.height - 0.5) * -8)
          }
          const leave = () => {
            rx(0)
            ry(0)
          }
          el.addEventListener('pointermove', move)
          el.addEventListener('pointerleave', leave)
          return () => {
            el.removeEventListener('pointermove', move)
            el.removeEventListener('pointerleave', leave)
          }
        })

        return () => [...cleanups, ...tiltCleanups].forEach((c) => c())
      })
    },
    { scope },
  )
}
