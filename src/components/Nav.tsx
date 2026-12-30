export function Nav() {
  return (
    <header className="nav" data-nav>
      <div className="nav__inner wrap">
        <a href="#top" className="nav__brand" data-cursor="link">
          Prakruthi S B
        </a>
        <span className="nav__role mono">AI/ML Engineer · Data Scientist</span>
        <nav className="nav__links mono" aria-label="Sections">
          <a className="ul" href="#work">Work</a>
          <a className="ul" href="#experience">Experience</a>
          <a className="ul" href="#recognition">Recognition</a>
          <a className="ul" href="#how">Say hello</a>
        </nav>
      </div>
    </header>
  )
}
