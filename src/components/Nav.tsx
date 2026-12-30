import { useEffect, useState } from 'react'

const items = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'how', label: 'Say hello' },
]

export function Nav() {
  const [active, setActive] = useState('')

useEffect(() => {
  const update = () => {
    // the section that has most recently crossed the middle of the screen
    const passed = items
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el && el.getBoundingClientRect().top <= window.innerHeight / 2)
      .sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)
    setActive(passed[0]?.id ?? '')
  }
  update()
  window.addEventListener('scroll', update, { passive: true })
  return () => window.removeEventListener('scroll', update)
}, [])

  return (
    <header className="nav" data-nav>
      <div className="nav__inner wrap">
        <a href="#top" className="nav__brand" data-cursor="link">
          Prakruthi S B
        </a>
        <span className="nav__role mono">AI/ML Engineer · Data Scientist</span>
        {items.map(({ id, label }) => (
          <a key={id} className="ul" href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
            {label}
          </a>
        ))}
      </div>
    </header>
  )
}
