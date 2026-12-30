import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Mobile browsers fire resize when the address bar shows/hides; ignoring it stops jumpy re-layouts.
ScrollTrigger.config({ ignoreMobileResize: true })

export const motionQuery = '(prefers-reduced-motion: no-preference)'
export const finePointerQuery = '(hover: hover) and (pointer: fine)'

export { gsap, ScrollTrigger, useGSAP }
