import type { ReactNode } from 'react'
import doctalkShot from '../assets/img/doctalk-kannada.webp'
import movieShot from '../assets/img/movie-recommender.webp'
import { moreProjects, projects, type Project } from '../data/content'
import { Arrow } from './Icons'
import { FraudVisual, PortfolioVisual, VoiceVisual } from './Visuals'
import { Words } from './Words'

const byId = (id: string) => projects.find((p) => p.id === id) as Project

function Window({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  return (
    <div className="window">
      <div className="window__bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
    </div>
  )
}

function Plate({ children, tone = 'sand', href, label }: { children: ReactNode; tone?: 'sand' | 'ink'; href?: string; label?: string }) {
  const inner = (
    <div className="plate__inner" data-parallax>
      {children}
    </div>
  )
  return href ? (
    <a className={`plate plate--${tone}`} href={href} target="_blank" rel="noreferrer" data-plate data-cursor="view" aria-label={label}>
      {inner}
    </a>
  ) : (
    <div className={`plate plate--${tone}`} data-plate>
      {inner}
    </div>
  )
}

function Links({ project }: { project: Project }) {
  return (
    <div className="links">
      {project.links.map((l) =>
        l.primary ? (
          <a key={l.label} className="btn" href={l.href} target={l.href === '#' ? undefined : '_blank'} rel="noreferrer" data-magnetic>
            <span>{l.label}</span> <Arrow />
          </a>
        ) : (
          <a key={l.label} className="ul link" href={l.href} target="_blank" rel="noreferrer">
            {l.label} <Arrow />
          </a>
        ),
      )}
    </div>
  )
}

function Head({ project, size = 'lg' }: { project: Project; size?: 'lg' | 'md' }) {
  return (
    <div className={`proj__head proj__head--${size}`}>
      <div className="proj__titlewrap">
        <span className="proj__idx mono">({project.index})</span>
        <h3 className="proj__title">
          {project.title}
          {project.titleItalic ? (
            <>
              {' '}
              <em>{project.titleItalic}</em>
            </>
          ) : null}
        </h3>
      </div>
      {size === 'lg' ? <span className="proj__tags mono">{project.tags}</span> : null}
    </div>
  )
}

function Feature({ project, media, reverse }: { project: Project; media: ReactNode; reverse?: boolean }) {
  return (
    <article className="proj proj--feature">
      <Head project={project} />
      <div className={`proj__body${reverse ? ' proj__body--reverse' : ''}`}>
        <div className="proj__media">{media}</div>
        <div className="proj__text" data-reveal>
          {project.lead ? <p className="proj__lead">{project.lead}</p> : null}
          <p className="proj__desc">{project.body}</p>
          {project.stack ? <p className="proj__stack mono">{project.stack}</p> : null}
          <Links project={project} />
        </div>
      </div>
    </article>
  )
}

function Pair({ project, media }: { project: Project; media: ReactNode }) {
  return (
    <article className="proj proj--pair">
      <Head project={project} size="md" />
      {media}
      <div className="proj__text" data-reveal>
        <div className="proj__meta">
          {project.published ? <span className="pill mono">Published</span> : null}
          <span className="mono muted">{project.tags}</span>
        </div>
        <p className="proj__desc">{project.body}</p>
        <Links project={project} />
      </div>
    </article>
  )
}

export function Work() {
  const doctalk = byId('doctalk')
  const fraud = byId('fraud')
  const portfolio = byId('portfolio')
  const voice = byId('bharatvaani')
  const movies = byId('movies')

  return (
    <section id="work" className="work wrap">
      <div className="section-head">
        <h2 className="display" data-split aria-label="Selected work">
          <Words text="Selected" />{' '}
          <em className="accent">
            <Words text="work" />
          </em>
        </h2>
        <p className="section-head__note" data-reveal>
          Most important first. Each one is deployed or documented end to end, with real results in its README.
        </p>
      </div>

      <Feature
        project={doctalk}
        media={
          <Plate href={doctalk.links[0].href} label="Open the DocTalk live demo">
            <Window src={doctalkShot} alt="DocTalk answering a question about an uploaded document in Kannada" w={1140} h={544} />
          </Plate>
        }
      />

      <Feature
        project={fraud}
        reverse
        media={
          <Plate tone="ink">
            <FraudVisual />
          </Plate>
        }
      />

      <div className="pair">
        <Pair
          project={portfolio}
          media={
            <Plate href={portfolio.links[0].href} label="Open Portfolio Analyzer live demo">
              <PortfolioVisual />
            </Plate>
          }
        />
        <Pair
          project={voice}
          media={
            <Plate
              tone="ink"
              href={voice.links[0].href}
              label="Open the BharatVaani live demo"
            >
              <VoiceVisual />
            </Plate>
          }
        />
      </div>

      <article className="proj proj--compact">
        <div className="proj__media proj__media--small">
          <Plate href={movies.links[0].href} label="Open the Movie Recommender live demo">
            <Window src={movieShot} alt="Movie Recommender app with its searchable movie list" w={1040} h={700} />
          </Plate>
        </div>
        <div className="proj__text" data-reveal>
          <Head project={movies} size="md" />
          <p className="proj__desc">{movies.body}</p>
          <Links project={movies} />
        </div>
      </article>

      <div className="more" data-reveal>
        <span className="mono muted">Also on GitHub</span>
        {moreProjects.map((p) => (
          <a key={p.href} className="ul" href={p.href} target="_blank" rel="noreferrer">
            {p.label} <Arrow />
          </a>
        ))}
      </div>
    </section>
  )
}
