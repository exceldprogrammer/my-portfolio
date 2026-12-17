import { profile } from '../data/profile'
import { usePlainMode } from '../hooks/usePlainMode'
import './Nav.css'

const items = [
  ['#licence', 'Licence', 'About'],
  ['#missions', 'Missions', 'Projects'],
  ['#scrolls', 'Scrolls', 'Skills'],
  ['#path', 'The path', 'Experience'],
  ['#summon', 'Summon me', 'Contact'],
] as const

export function Nav() {
  const { plain, toggle } = usePlainMode()
  return (
    <nav className="nav" aria-label="Main">
      <a href="#top" className="nav__brand">
        <span className="nav__mark" aria-hidden="true">
          忍
        </span>
        <span className="nav__name">
          {profile.name}
          <span className="nav__sub"> / {plain ? 'Portfolio' : 'Candidate file'}</span>
        </span>
      </a>
      <ul className="nav__links">
        {items.map(([href, themed, simple]) => (
          <li key={href}>
            <a href={href}>{plain ? simple : themed}</a>
          </li>
        ))}
      </ul>
      <button className="nav__mode" type="button" onClick={toggle} aria-pressed={plain}>
        {plain ? 'Theme on' : 'Plain mode'}
      </button>
    </nav>
  )
}
