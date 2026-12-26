const dots: Array<[number, number]> = [
  [70, 330], [100, 350], [130, 320], [160, 345], [190, 328], [220, 356], [250, 318], [280, 340],
  [310, 352], [340, 324], [370, 346], [400, 330], [430, 354], [460, 322], [490, 342], [520, 326],
  [550, 350], [580, 332], [610, 346], [640, 320], [85, 290], [145, 282], [205, 296], [265, 276],
  [325, 292], [385, 280], [445, 298], [505, 284], [565, 294], [625, 278], [115, 246], [235, 238],
  [355, 250], [475, 240], [595, 252], [175, 210], [415, 204], [535, 214],
]
const flagged: Array<[number, number]> = [[160, 112], [340, 84], [500, 120], [600, 74]]

export function FraudVisual() {
  return (
    <svg viewBox="0 0 720 420" className="visual" role="img" aria-label="Thousands of transactions, with four flagged as fraud above the 0.9 probability line">
      <rect width="720" height="420" fill="#1C1A16" />
      <g fill="#5B554A">
        {dots.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} className="tx" cx={cx} cy={cy} r="3" />
        ))}
      </g>
      <line className="march" x1="60" y1="160" x2="660" y2="160" stroke="#D98A5E" strokeWidth="1" strokeDasharray="5 6" />
      <text x="60" y="148" fill="#D98A5E" fontFamily="JetBrains Mono, monospace" fontSize="12">
        P(fraud) &gt; 0.9 — flag
      </text>
      <g fill="#D98A5E">
        {flagged.map(([cx, cy]) => (
          <circle key={`f-${cx}`} cx={cx} cy={cy} r="8" />
        ))}
      </g>
      <g className="halo" fill="none" stroke="#D98A5E" strokeOpacity="0.4">
        {flagged.map(([cx, cy]) => (
          <circle key={`h-${cx}`} cx={cx} cy={cy} r="17" />
        ))}
      </g>
      <text x="60" y="400" fill="#F3EDE2" fontFamily="Fraunces Variable, serif" fontSize="22" fontStyle="italic">
        1,639 caught · 4 missed
      </text>
    </svg>
  )
}

export function PortfolioVisual() {
  return (
    <svg viewBox="0 0 560 300" className="visual" role="img" aria-label="Portfolio growth line and allocation ring">
      <rect width="560" height="300" fill="#E6DDCC" />
      <g stroke="#CFC3AD">
        <line x1="40" y1="80" x2="340" y2="80" />
        <line x1="40" y1="150" x2="340" y2="150" />
        <line x1="40" y1="220" x2="340" y2="220" />
      </g>
      <path d="M40 232 L80 210 L120 218 L160 176 L200 186 L240 138 L280 148 L330 96 L330 250 L40 250 Z" fill="#4E5A36" fillOpacity="0.14" />
      <path className="draw" pathLength={1} d="M40 232 L80 210 L120 218 L160 176 L200 186 L240 138 L280 148 L330 96" fill="none" stroke="#1C1A16" strokeWidth="2" />
      <circle cx="330" cy="96" r="6" fill="#A3461F" />
      <g className="ring">
        <circle cx="450" cy="150" r="64" fill="none" stroke="#CFC3AD" strokeWidth="20" />
        <circle cx="450" cy="150" r="64" fill="none" stroke="#A3461F" strokeWidth="20" strokeDasharray="160 402" transform="rotate(-90 450 150)" />
        <circle cx="450" cy="150" r="64" fill="none" stroke="#4E5A36" strokeWidth="20" strokeDasharray="110 402" strokeDashoffset="-166" transform="rotate(-90 450 150)" />
        <circle cx="450" cy="150" r="64" fill="none" stroke="#1C1A16" strokeWidth="20" strokeDasharray="70 402" strokeDashoffset="-282" transform="rotate(-90 450 150)" />
      </g>
      <text x="450" y="157" textAnchor="middle" fill="#1C1A16" fontFamily="Fraunces Variable, serif" fontStyle="italic" fontSize="20">
        RAG
      </text>
    </svg>
  )
}

const waveIn = [28, 68, 104, 52, 128, 80, 44, 96, 60, 24]
const waveOut = [40, 84, 56, 116, 68, 32, 80, 48, 92, 24]

export function VoiceVisual() {
  return (
    <svg viewBox="0 0 560 300" className="visual" role="img" aria-label="Kannada speech waveform translated into a Hindi speech waveform">
      <rect width="560" height="300" fill="#1C1A16" />
      <g className="wave" fill="#D98A5E">
        {waveIn.map((h, i) => (
          <rect key={`i${i}`} x={40 + i * 14} y={150 - h / 2} width="6" height={h} rx="3" />
        ))}
      </g>
      <text x="40" y="250" fill="#F3EDE2" fontSize="18" fontFamily="'Noto Sans Kannada', sans-serif">ಕನ್ನಡ</text>
      <rect x="214" y="124" width="132" height="52" rx="26" fill="none" stroke="#F3EDE2" strokeOpacity="0.5" />
      <text x="280" y="155" textAnchor="middle" fill="#F3EDE2" fontFamily="JetBrains Mono, monospace" fontSize="12">
        IndicTrans2 1B
      </text>
      <path d="M186 150 H208 M352 150 H374" stroke="#F3EDE2" strokeOpacity="0.4" />
      <g className="wave" fill="#B9C49A">
        {waveOut.map((h, i) => (
          <rect key={`o${i}`} x={388 + i * 14} y={150 - h / 2} width="6" height={h} rx="3" />
        ))}
      </g>
      <text x="388" y="250" fill="#F3EDE2" fontSize="18" fontFamily="'Noto Sans Devanagari', sans-serif">हिन्दी</text>
    </svg>
  )
}
