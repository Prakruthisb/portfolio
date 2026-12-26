import { links } from '../data/content'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

const quote = "I start with the data, not the model. Most of what makes a system good is decided before training: what's in the dataset, what's missing, and"
const quoteEnd = 'what a wrong answer costs.'

export function HowIWork() {
  return (
    <section id="how" className="how wrap">
      <span className="how__label mono muted">How I work</span>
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
          <p data-reveal>On the fraud detection project, that meant choosing recall over precision, because a missed fraud hurts more than a false alert.</p>
          <p data-reveal>I like things that ship. A model nobody can open is just a notebook, so I deploy it and write the README so the next person can run it.</p>
          <p data-reveal>I want to know why a model decided something, which is why my work shows SHAP values, source pages and plain-English summaries.</p>
          <p data-reveal>And I build for people who are usually left out, which is why so much of my work speaks Kannada, Hindi, Tamil and five more languages.</p>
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
