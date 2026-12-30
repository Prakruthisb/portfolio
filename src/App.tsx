import { useRef } from 'react'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowIWork } from './components/HowIWork'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { Recognition } from './components/Recognition'
import { Stats } from './components/Stats'
import { Work } from './components/Work'
import { useSiteAnimations } from './hooks/useSiteAnimations'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { Experience } from './components/Experience'

export default function App() {
  const root = useRef<HTMLDivElement>(null)
  useSmoothScroll()
  useSiteAnimations(root)

  return (
    <div className="site" ref={root}>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <div className="progress" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Experience />
        <Work />
        <Recognition />
        <HowIWork />
      </main>
      <Footer />
      <Cursor />
    </div>
  )
}
