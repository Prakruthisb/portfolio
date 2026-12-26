const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer wrap mono">
      <span>Prakruthi S B · Bengaluru, India</span>
      <a className="ul" href="#top">
        Back to top ↑
      </a>
      <span>© {YEAR}</span>
    </footer>
  )
}
