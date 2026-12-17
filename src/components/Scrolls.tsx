import { techniques } from '../data/profile'
import { usePlainMode } from '../hooks/usePlainMode'
import { EpisodeTitle } from './EpisodeTitle'
import './Scrolls.css'

export function Scrolls() {
  const { plain } = usePlainMode()
  return (
    <section id="scrolls" className="section scrolls">
      <div className="section__inner">
        <EpisodeTitle ep="04" kanji="修行" label="Training arc" title="Techniques, with proof" plainLabel="Skills" plainTitle="Skills, with proof" />
        <ul className="scrolls__grid">
          {techniques.map((t, i) => (
            <li key={t.name} className="scroll" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              {!plain && (
                <span className="scroll__kanji" aria-hidden="true">
                  {t.kanji}
                </span>
              )}
              <h3 className="scroll__name">{t.name}</h3>
              <p className="scroll__tools">{t.tools.join(' · ')}</p>
              <p className="scroll__proof">{t.proof}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
