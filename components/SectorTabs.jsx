'use client'

import { useRef, useState } from 'react'

/** Sector picker on wide screens; every sector stays readable in sequence on small ones. */
export default function SectorTabs({ sectors }) {
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])

  const onKeyDown = (event) => {
    const last = sectors.length - 1
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="sectors">
      <div className="sectors-list" role="tablist" aria-orientation="vertical" aria-label="Secteurs d’intervention" onKeyDown={onKeyDown}>
        {sectors.map(({ title }, index) => (
          <button
            type="button"
            role="tab"
            key={title}
            id={`sector-tab-${index}`}
            ref={(node) => { tabRefs.current[index] = node }}
            aria-selected={index === active}
            aria-controls={`sector-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {title}
          </button>
        ))}
      </div>
      <div className="sectors-panels">
        {sectors.map(({ title, challenge, solution }, index) => (
          <article
            key={title}
            id={`sector-panel-${index}`}
            className="sector-panel"
            role="tabpanel"
            aria-labelledby={`sector-tab-${index}`}
            data-active={index === active}
          >
            <h3>{title}</h3>
            <dl>
              <div>
                <dt>Le défi</dt>
                <dd>{challenge}</dd>
              </div>
              <div>
                <dt>La solution SmartDex</dt>
                <dd>{solution}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  )
}
