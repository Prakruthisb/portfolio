import { Fragment } from 'react'
import { skills } from '../data/content'

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <div className="marquee__row" aria-hidden={hidden || undefined}>
      {skills.map((s) => (
        <Fragment key={s}>
          <span>{s}</span>
          <span className="marquee__star" aria-hidden="true">
            ✳
          </span>
        </Fragment>
      ))}
    </div>
  )
}

export function Marquee() {
  return (
    <div className="marquee" data-marquee>
      <div className="marquee__track" data-marquee-track>
        <Row />
        <Row hidden />
      </div>
    </div>
  )
}
