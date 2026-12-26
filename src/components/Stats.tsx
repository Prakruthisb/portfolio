type Stat = {
  value: string
  label: string
  count?: { to: number; decimals: number; suffix: string }
  tone?: 'accent' | 'olive' | 'italic'
}

const stats: Stat[] = [
  { value: '99.7%', label: 'fraud recall on 6.3M transactions', count: { to: 99.7, decimals: 1, suffix: '%' }, tone: 'accent' },
  { value: '8', label: 'Indian languages my RAG systems speak', count: { to: 8, decimals: 0, suffix: '' } },
  { value: 'Semi-final', label: 'Flipkart GRiD 8.0, national level', tone: 'italic' },
  { value: 'Published', label: 'research on RAG for portfolio analysis', tone: 'olive' },
]

export function Stats() {
  return (
    <section className="wrap" aria-label="Highlights">
      <div className="stats">
        {stats.map((s) => (
          <div className="stat" data-reveal key={s.label}>
            <span
              className={`stat__value${s.tone ? ` stat__value--${s.tone}` : ''}`}
              data-count={s.count?.to}
              data-decimals={s.count?.decimals}
              data-suffix={s.count?.suffix}
            >
              {s.value}
            </span>
            <span className="stat__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
