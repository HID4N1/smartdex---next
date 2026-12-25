import { frenchSpacing } from '../../lib/typography'

/** Native disclosure list. Each item is { question, answer } where answer may be JSX. */
export default function Faq({ items }) {
  return (
    <div className="faq">
      {items.map(({ question, answer }) => (
        <details className="faq-item" key={question}>
          <summary>{frenchSpacing(question)}</summary>
          <div className="faq-item-answer">
            {typeof answer === 'string' ? <p>{frenchSpacing(answer)}</p> : answer}
          </div>
        </details>
      ))}
    </div>
  )
}
