import { PlainModeProvider } from './hooks/usePlainMode'
import { useReveal } from './hooks/useReveal'
import { GateIntro } from './components/GateIntro'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Licence } from './components/Licence'
import { Missions } from './components/Missions'
import { Scrolls } from './components/Scrolls'
import { Path } from './components/Path'
import { Summon } from './components/Summon'

function Page() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <GateIntro />
      <Nav />
      <main id="main">
        <Hero />
        <Licence />
        <Missions />
        <Scrolls />
        <Path />
        <Summon />
      </main>
    </>
  )
}

export default function App() {
  return (
    <PlainModeProvider>
      <Page />
    </PlainModeProvider>
  )
}
