import { links } from '../data/content'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import { Words } from './Words'

const quote = "I start with the data, not the model. Most of what makes a system good is decided before training: what's in the dataset, what's missing, and"
const quoteEnd = 'what a wrong answer costs.'

export function HowIWork() {
  return (
    <section id="how" className="how wrap">
      <h2 className="display how__title" data-split aria-label="How I work">
        <Words text="How I" />{' '}
        <em className="accent">
          <Words text="work" />
        </em>
      </h2>
      <div className="how__body">
        <p className="how__quote" data-scrub-words aria-label={`${quote} ${quoteEnd}`}>
          {quote.split(' ').map((w, i) => (
            <span className="sw" key={i} aria-hidden="true">
              {w}{' '}
            </span>
          ))}
          <em className="accent">
            {quoteEnd.split(' ').map((w, i) => (
              <span className="sw" key={`e${i}`} aria-hidden="true">
                {w}{' '}
              </span>
            ))}
          </em>
        </p>

        <div className="how__paras">
          <p data-reveal>
            I focus on building reliable, explainable ML systems
            that solve practical problems.
          </p>
          <p data-reveal>
            From data pipelines to deployment, I enjoy turning
            ideas into applications people can actually use.
          </p>
        </div>

        <div className="hello">
          <a className="hello__link" href={links.email} data-reveal data-cursor="link">
            Say <em className="accent">hello</em> <span className="arw">↗</span>
          </a>
          <div className="icons" data-reveal>
            <a className="ico" href={links.email} aria-label={`Email ${links.emailText}`} data-magnetic>
              <MailIcon />
            </a>
            <a className="ico" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-magnetic>
              <LinkedInIcon />
            </a>
            <a className="ico" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-magnetic>
              <GitHubIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
