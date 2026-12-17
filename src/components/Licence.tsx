import { useState } from 'react'
import { profile, stats } from '../data/profile'
import { EpisodeTitle } from './EpisodeTitle'
import { HexChart } from './HexChart'
import './Licence.css'

export function Licence() {
  const [flipped, setFlipped] = useState(false)
  const [turning, setTurning] = useState(false)

  // A 2D squash-and-swap flip. Real 3D backface flips blank out in iOS Safari
  // inside a <button>, so only one face is ever rendered.
  function flip() {
    if (turning) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFlipped((f) => !f)
      return
    }
    setTurning(true)
    setTimeout(() => setFlipped((f) => !f), 180)
    setTimeout(() => setTurning(false), 200)
  }

  return (
    <section id="licence" className="section licence">
      <div className="section__inner">
        <EpisodeTitle tone="light" ep="02" kanji="免許" label="The licence" title="Who's taking the exam?" plainLabel="About" plainTitle="About me" />

        <div className="licence__grid">
          <button
            type="button"
            className={`licence__card ${turning ? 'is-turning' : ''}`}
            onClick={flip}
            aria-pressed={flipped}
            aria-label={flipped ? 'Developer licence, back. Press to flip to the front.' : 'Developer licence, front. Press to flip to the back.'}
            data-reveal
          >
            <span className="licence__badge" aria-hidden="true">
              <small>No.</small>
              <strong>26</strong>
            </span>
            {!flipped ? (
            <span className="licence__face licence__front">
              <span className="licence__top">
                <span>Dev licence</span>
              </span>
              <span className="licence__body">
                {profile.photo ? (
                  <img className="licence__photo" src={profile.photo} alt="" />
                ) : (
                  <span className="licence__photo licence__photo--empty">Photo</span>
                )}
                <span className="licence__fields">
                  <Field k="Name" v={profile.name} big />
                  <Field k="Class" v={profile.className} />
                  <Field k="Base" v={profile.base} />
                  <Field k="Status" v={profile.status} accent />
                </span>
              </span>
              <span className="licence__foot">
                <span>Tap to flip</span>
                <span className="licence__stamp">Passed</span>
              </span>
            </span>
            ) : (
            <span className="licence__face licence__back">
              <span className="licence__top">
                <span>Holder record</span>
                <span>@{profile.handle}</span>
              </span>
              <span className="licence__back-body">
                <span className="licence__back-kanji" aria-hidden="true">念</span>
                <span>Still curious. Learns by shipping. Reads the docs. Writes the migration before the feature.</span>
              </span>
              <span className="licence__barcode" aria-hidden="true" />
            </span>
            )}
          </button>

          <div className="licence__about" data-reveal>
            <HexChart stats={stats} />
            <p>{profile.about}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ k, v, big, accent }: { k: string; v: string; big?: boolean; accent?: boolean }) {
  return (
    <span className="licence__field">
      <span className="licence__key">{k}</span>
      <span className={`licence__val ${big ? 'licence__val--big' : ''} ${accent ? 'licence__val--accent' : ''}`}>{v}</span>
    </span>
  )
}
