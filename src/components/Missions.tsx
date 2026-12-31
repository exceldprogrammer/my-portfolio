import { useEffect, useRef, useState } from 'react'
import { isRealLink, missions, trainingLog, type Mission } from '../data/profile'
import { usePlainMode } from '../hooks/usePlainMode'
import { EpisodeTitle } from './EpisodeTitle'
import './Missions.css'

const tilts = ['-1.5deg', '1deg', '-0.5deg', '1.5deg']

export function Missions() {
  const { plain } = usePlainMode()
  const [open, setOpen] = useState<Mission | null>(null)

  return (
    <section id="missions" className="section missions">
      <div className="section__inner">
        <EpisodeTitle ep="03" kanji="任務" label="Mission board" title="Completed missions" plainLabel="Projects" plainTitle="Selected projects" />
        <p className="missions__intro">
          {plain ? 'Most substantial first.' : 'Ranked by difficulty. Open a mission to read the full report.'}
        </p>

        <ul className="missions__grid">
          {missions.map((m, i) => (
            <li key={m.id} className="mission-slot" data-reveal>
              <article className="mission" style={{ ['--tilt' as string]: tilts[i % tilts.length] }}>
              <span className="mission__pin" aria-hidden="true" />
              <div className="mission__head">
                <span className="mission__status">{m.status}</span>
                <span className={`mission__rank mission__rank--${m.rank}`} aria-label={`Rank ${m.rank}`}>
                  {m.rank}
                </span>
              </div>
              <h3 className="mission__title">{m.title}</h3>
              <p className="mission__summary">{m.summary}</p>
              <ul className="mission__stack" aria-label="Built with">
                {m.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="mission__actions">
                <button type="button" className="mission__btn mission__btn--solid" onClick={() => setOpen(m)}>
                  Read report
                </button>
                {m.links.map((l) => (
                  <MissionLink key={l.label} {...l} />
                ))}
              </div>
              </article>
            </li>
          ))}
        </ul>

        <details className="missions__log">
          <summary>
            {plain ? 'Practice projects' : 'Academy training log'} ({trainingLog.length} {plain ? 'exercises' : 'D-rank exercises'})
          </summary>
          <p>{trainingLog.join(' · ')}</p>
        </details>
      </div>

      <MissionReport mission={open} onClose={() => setOpen(null)} />
    </section>
  )
}

function MissionLink({ label, href }: { label: string; href: string }) {
  if (!isRealLink(href)) {
    return (
      <span className="mission__btn mission__btn--ghost" aria-disabled="true" title="Link coming soon">
        {label}
      </span>
    )
  }
  return (
    <a className="mission__btn mission__btn--ghost" href={href} target="_blank" rel="noreferrer">
      {label} <span aria-hidden="true">↗</span>
    </a>
  )
}

function MissionReport({ mission, onClose }: { mission: Mission | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (mission && !d.open) d.showModal()
    if (!mission && d.open) d.close()
  }, [mission])

  return (
    <dialog
      ref={ref}
      className="report"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="report-title"
    >
      {mission && (
        <article className="report__scroll">
          <header className="report__head">
            <div>
              <p className="report__meta">Mission report · Rank {mission.rank}</p>
              <h3 id="report-title" className="report__title">{mission.title}</h3>
            </div>
            <button type="button" className="report__close" onClick={onClose} aria-label="Close report">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
          </header>
          <dl className="report__body">
            <dt>Objective</dt>
            <dd>{mission.report.objective}</dd>
            <dt>Approach</dt>
            <dd>
              <ul>
                {mission.report.approach.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </dd>
            {mission.report.hardestPart && (
              <>
                <dt>Hardest part</dt>
                <dd>{mission.report.hardestPart}</dd>
              </>
            )}
            <dt>Outcome</dt>
            <dd>{mission.report.outcome}</dd>
            <dt>Built with</dt>
            <dd className="report__stack">{mission.stack.join(' · ')}</dd>
          </dl>
          <footer className="report__foot">
            {mission.links.map((l) => (
              <MissionLink key={l.label} {...l} />
            ))}
          </footer>
        </article>
      )}
    </dialog>
  )
}
