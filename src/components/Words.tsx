import { Fragment } from 'react'

/**
 * Splits text into masked words so headings can rise into view word by word.
 * Screen readers get the plain text through aria-label on the parent element.
 * Spaces sit between the masks, not inside them, so they never collapse.
 */
export function Words({ text }: { text: string }) {
  const parts = text.split(' ')
  return (
    <>
      {parts.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="w" aria-hidden="true">
            <span className="wi">{word}</span>
          </span>
          {i < parts.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  )
}
