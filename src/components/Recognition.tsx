import gridCert from '../assets/img/cert-flipkart-grid.webp'
import sprintCert from '../assets/img/cert-code-sprint.webp'
import { Words } from './Words'

const awards = [
  {
    src: gridCert,
    w: 1200,
    h: 850,
    alt: 'Flipkart GRiD 8.0 certificate of achievement naming Prakruthi S B a National Semi-Finalist',
    title: 'National Semi-Finalist, Flipkart GRiD 8.0',
    meta: 'Sep 2026',
  },
  {
    src: sprintCert,
    w: 1200,
    h: 813,
    alt: 'Certificate of merit awarding Prakruthi S B 1st place in Code Sprint at Don Bosco Institute of Technology',
    title: '1st place, Code Sprint',
    meta: 'DBIT · Sep 2025',
  },
]

export function Recognition() {
  return (
    <section id="recognition" className="recognition wrap">
      <h2 className="display" data-split aria-label="Along the way">
        <Words text="Along the" />{' '}
        <em className="accent">
          <Words text="way" />
        </em>
      </h2>
      <div className="awards">
        {awards.map((a) => (
          <figure className="award" key={a.title}>
            <div className="plate plate--sand award__plate" data-plate>
              <div className="plate__inner" data-parallax>
                <img src={a.src} alt={a.alt} width={a.w} height={a.h} loading="lazy" decoding="async" />
              </div>
            </div>
            <figcaption className="award__cap" data-reveal>
              <span className="award__title">{a.title}</span>
              <span className="mono muted">{a.meta}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
