
import { Words } from './Words'

export function Experience() {
  return (
    <section id="experience" className="experience wrap">
      <h2 className="display" data-split aria-label="Experience">
        <Words text="Experience" />
      </h2>

      <article className="experience__item" data-reveal>
        <div className="experience__header">
          <div>
            <h3>Assistant Operations Executive Intern</h3>
            <p className="mono muted">Home Locator · Bengaluru</p>
          </div>
          <span className="mono muted">Internship</span>
        </div>

        <ul className="experience__list">
          <li>
            Built an LLM-powered CRM classification and client
            assignment workflow using web scraping and Gemini API.
          </li>
          <li>
            Developed a property discovery website with location,
            configuration and price filters, ranking properties
            from nearest to farthest.
          </li>
          <li>
            Used prompt engineering to create AI-assisted social
            media scripts and improve content generation.
          </li>
        </ul>
      </article>
    </section>
  )
}
