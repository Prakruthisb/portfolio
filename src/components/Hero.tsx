import portrait from '../assets/img/prakruthi-portrait.webp'
import { Words } from './Words'

const NAME = 'Prakruthi'

export function Hero() {
  return (
    <section id="top" className="hero wrap">
      <h1 className="hero__name" aria-label={NAME}>
        {NAME.split('').map((c, i) => (
          <span className="ch" key={i} aria-hidden="true">
            <span className="chi">{c}</span>
          </span>
        ))}
        <span className="ch hero__dot" aria-hidden="true">
          <span className="chi">.</span>
        </span>
      </h1>

      <p className="hero__statement" data-split aria-label="I build machine learning that works outside the notebook: grounded, explainable, and shipped.">
        <Words text="I build machine learning that" />{' '}
        <em className="accent">
          <Words text="works outside the notebook" />
        </em>
        <Words text=": grounded, explainable, and shipped." />
      </p>

      <div className="hero__about" data-hero-fade>
        <p className="hero__intro">
          I'm a final-year Computer Science student in Bengaluru working on applied ML, LLM systems and data science. I build
          retrieval pipelines that answer in eight Indian languages, fraud detection systems that learn from 6.3 million
          transactions, and the APIs and dashboards that put them in front of real users.
        </p>
        <dl className="facts">
          <div>
            <dt className="mono">Now</dt>
            <dd>Intern · Home Locator (LLM workflows)</dd>
          </div>
          <div>
            <dt className="mono">Study</dt>
            <dd>BE Computer Science · CGPA 9.11</dd>
          </div>
        </dl>
      </div>

      <figure className="portrait">
        <div className="portrait__frame" data-portrait>
          <img
            src={portrait}
            alt="Portrait of Prakruthi S B smiling by a lake in Bengaluru"
            width={720}
            height={900}
            fetchPriority="high"
          />
        </div>
        <div className="badge" data-badge>
          <svg className="badge__ring" viewBox="0 0 150 150" aria-hidden="true">
            <defs>
              <path id="badge-circle" d="M75 75 m-56 0 a56 56 0 1 1 112 0 a56 56 0 1 1 -112 0" />
            </defs>
            <text fontFamily="JetBrains Mono, monospace" fontSize="10.8" letterSpacing="2.4" fill="#1C1A16">
              <textPath href="#badge-circle">OPEN TO ROLES · GRADUATING 2027 · </textPath>
            </text>
          </svg>
          <span className="badge__star" aria-hidden="true">
            ✳
          </span>
          <span className="sr-only">Open to roles, graduating 2027</span>
        </div>
        <figcaption className="mono">
          <span>Bengaluru, IN</span>
          <span>12.97° N</span>
        </figcaption>
      </figure>
    </section>
  )
}
