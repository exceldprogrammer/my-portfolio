import { isRealLink, profile } from '../data/profile'
import { usePlainMode } from '../hooks/usePlainMode'
import './Hero.css'

export function Hero() {
  const { plain } = usePlainMode()
  const hasResume = isRealLink(profile.resumeUrl)

  return (
    <header className="hero" id="top">
      {!plain && (
        <div className="hero__deco" aria-hidden="true">
          <span className="hero__lines" />
          <span className="hero__sun" />
          <span className="hero__ep">第一話</span>
          {[
            [58, 24, 6, 0],
            [66, 62, 4, 1],
            [80, 36, 8, 2],
            [52, 78, 5, 0.5],
            [90, 70, 3, 1.5],
            [74, 18, 4, 2.4],
          ].map(([x, y, size, delay], i) => (
            <span
              key={i}
              className="hero__mote"
              style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, animationDelay: `${delay}s` }}
            />
          ))}
        </div>
      )}
      <div className="hero__inner">
        {plain ? (
          <p className="eyebrow">Full-stack developer</p>
        ) : (
          <p className="hero__band">
            <span>Episode 01</span>
            <span className="hero__band-kanji" aria-hidden="true">開門</span>
            <span>The gate opens</span>
          </p>
        )}
        <h1 className="hero__name" data-text={profile.name}>
          {profile.name}
        </h1>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__actions">
          <a className="btn btn--seal" href="#missions">
            {plain ? 'See projects' : 'View missions'}
          </a>
          <a
            className="btn btn--ghost"
            href={hasResume ? profile.resumeUrl : '#summon'}
            {...(hasResume ? { download: true } : {})}
          >
            {hasResume ? 'Résumé (PDF)' : 'Get in touch'}
          </a>
        </div>
      </div>
      {!plain && (
        <a className="hero__next" href="#licence">
          <span className="hero__next-label">Next episode</span>
          <span className="hero__next-title">Who's taking the exam?</span>
          <span aria-hidden="true">▶</span>
        </a>
      )}
    </header>
  )
}
