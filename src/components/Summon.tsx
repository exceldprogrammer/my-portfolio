import { useState, type FormEvent } from 'react'
import { isRealLink, profile } from '../data/profile'
import { usePlainMode } from '../hooks/usePlainMode'
import { EpisodeTitle } from './EpisodeTitle'
import './Summon.css'

type Phase = 'idle' | 'sealing' | 'done' | 'error'

// Five seals, played in order before the smoke.
const YEAR = new Date().getFullYear()

const SEALS = ['子', '丑', '寅', '申', '午']

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Summon() {
  const { plain } = usePlainMode()
  const [phase, setPhase] = useState<Phase>('idle')
  const [seal, setSeal] = useState(-1)
  const [error, setError] = useState('')

  const canSend = isRealLink(profile.formEndpoint) || isRealLink(profile.email)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const brief = String(data.get('brief') ?? '').trim()

    setError('')
    setPhase('sealing')

    const animate = async () => {
      if (plain || reduced()) return
      for (let i = 0; i < SEALS.length; i++) {
        setSeal(i)
        await sleep(160)
      }
    }

    try {
      if (String(data.get('_honey') ?? '') !== '') {
        // A bot filled the hidden field. Pretend it worked.
      } else if (isRealLink(profile.formEndpoint)) {
        const [res] = await Promise.all([
          fetch(profile.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: profile.formAccessKey,
              name,
              email,
              message: brief,
              replyto: email,
              subject: `Portfolio: mission brief from ${name}`,
              from_name: 'Portfolio',
            }),
          }),
          animate(),
        ])
        const json = (await res.json().catch(() => ({}))) as { success?: string | boolean }
        if (!res.ok || String(json.success) !== 'true') throw new Error('send-failed')
      } else {
        await animate()
        const subject = encodeURIComponent(`Mission brief from ${name}`)
        const body = encodeURIComponent(`${brief}\n\n${name}\n${email}`)
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      }
      form.reset()
      setPhase('done')
    } catch {
      setError(`That didn't go through. Email me directly at ${profile.email}.`)
      setPhase('error')
    } finally {
      setSeal(-1)
    }
  }

  return (
    <section id="summon" className="section summon">
      <div className="section__inner summon__grid">
        <div className="summon__copy" data-reveal>
          <EpisodeTitle tone="orange" ep="06" kanji="召喚" label="Final episode" title="Need a developer on your team?" plainLabel="Contact" />
          <p className="summon__lede">
            Tell me about the role or the project. I reply to every message.
          </p>
          <ul className="summon__links">
            <li>
              <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
            </li>
            {isRealLink(profile.links.linkedin) && (
              <li>
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              </li>
            )}
            {isRealLink(profile.email) && (
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
            )}
          </ul>
        </div>

        <form className="summon__form" onSubmit={onSubmit} data-reveal>
          <input className="summon__honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label>
            Name
            <input name="name" type="text" required autoComplete="name" />
          </label>
          <label>
            Email
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            {plain ? 'Message' : 'Mission brief'}
            <textarea name="brief" rows={4} required />
          </label>

          <div className="summon__seals" aria-hidden="true" data-active={phase === 'sealing'}>
            {SEALS.map((s, i) => (
              <span key={s} className={i <= seal ? 'is-lit' : ''}>{s}</span>
            ))}
          </div>

          <button className="btn summon__send" type="submit" disabled={!canSend || phase === 'sealing'}>
            {phase === 'sealing' ? 'Sealing…' : plain ? 'Send' : 'Summon'}
          </button>

          <p className="summon__status" role="status">
            {!canSend && 'The contact form is not connected yet. Reach me on GitHub for now.'}
            {phase === 'done' && (plain ? 'Sent. Thank you.' : 'Summoned. I will be in touch soon.')}
            {phase === 'error' && error}
          </p>

          {phase === 'done' && !plain && <span className="summon__smoke" aria-hidden="true" />}
        </form>
      </div>
      <footer className="summon__footer section__inner">
        © {YEAR} {profile.name} · Built with React · No templates were harmed
      </footer>
    </section>
  )
}
