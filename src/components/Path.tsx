import { stages } from '../data/profile'
import { EpisodeTitle } from './EpisodeTitle'
import './Path.css'

export function Path() {
  return (
    <section id="path" className="section path">
      <div className="section__inner">
        <EpisodeTitle ep="05" kanji="軌跡" label="The story so far" title="How I got here" plainLabel="Experience" />
        <ol className="path__list">
          {stages.map((s, i) => (
            <li key={s.title} className="path__stage" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="path__node" aria-hidden="true" />
              <p className="path__when">{s.when}</p>
              <h3 className="path__title">{s.title}</h3>
              <p className="path__desc">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
