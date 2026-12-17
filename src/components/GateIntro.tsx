import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { usePlainMode } from '../hooks/usePlainMode'
import './GateIntro.css'

const SEEN = 'portfolio:gate-seen'

/**
 * Plays once per visit, like the cold open of an episode:
 * speed lines burst, an impact frame flashes, the title card slams in,
 * then the whole screen is slashed away.
 */
export function GateIntro() {
  const { plain } = usePlainMode()
  const [phase, setPhase] = useState<'play' | 'exit' | 'gone'>(() => {
    if (typeof window === 'undefined') return 'gone'
    if (sessionStorage.getItem(SEEN)) return 'gone'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'gone'
    return 'play'
  })

  useEffect(() => {
    if (phase === 'gone') return
    sessionStorage.setItem(SEEN, '1')
    // One timer per phase: changing phase runs the cleanup, which would
    // cancel any later timer started here.
    const next = phase === 'play'
      ? setTimeout(() => setPhase('exit'), 1700)
      : setTimeout(() => setPhase('gone'), 600)
    return () => clearTimeout(next)
  }, [phase])

  if (plain || phase === 'gone') return null

  return (
    <div className={`intro intro--${phase}`} aria-hidden="true" onClick={() => setPhase('gone')}>
      <span className="intro__lines" />
      <span className="intro__impact" />
      <div className="intro__card">
        <span className="intro__ep">第一話</span>
        <span className="intro__name">{profile.name}</span>
        <span className="intro__sub">Episode 01 · The gate opens</span>
      </div>
      <span className="intro__slash intro__slash--a" />
      <span className="intro__slash intro__slash--b" />
      <span className="intro__skip">Tap to skip</span>
    </div>
  )
}
