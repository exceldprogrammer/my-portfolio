import type { ReactNode } from 'react'
import { usePlainMode } from '../hooks/usePlainMode'
import './EpisodeTitle.css'

interface Props {
  ep: string
  kanji: string
  label: string
  title: ReactNode
  plainLabel: string
  plainTitle?: ReactNode
  tone?: 'dark' | 'light' | 'orange'
}

/** An anime-style episode title card that opens each section. */
export function EpisodeTitle({ ep, kanji, label, title, plainLabel, plainTitle, tone = 'dark' }: Props) {
  const { plain } = usePlainMode()

  if (plain) {
    return (
      <header className="ep ep--plain">
        <p className="eyebrow">{plainLabel}</p>
        <h2 className="heading">{plainTitle ?? title}</h2>
      </header>
    )
  }

  return (
    <header className={`ep ep--${tone}`} data-reveal>
      <div className="ep__band">
        <span className="ep__no">Episode {ep}</span>
        <span className="ep__kanji" aria-hidden="true">{kanji}</span>
        <span className="ep__label">{label}</span>
      </div>
      <h2 className="ep__title">{title}</h2>
      <span className="ep__flash" aria-hidden="true" />
    </header>
  )
}
