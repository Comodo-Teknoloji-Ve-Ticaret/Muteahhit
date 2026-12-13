import { DayNight } from './components/DayNight'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Process } from './components/Process'
import { Project } from './components/Project'
import { ScrollBuild } from './components/ScrollBuild'
import { Stats } from './components/Stats'
import { useReveal } from './components/useReveal'
import { Visit } from './components/Visit'
import { Why } from './components/Why'

export function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#icerik">İçeriğe geç</a>
      <Header />
      <main id="top">
        <ScrollBuild />
        <div id="icerik">
          <Stats />
          <Project />
          <Gallery />
          <DayNight />
          <Process />
          <Why />
          <Visit />
        </div>
      </main>
      <Footer />
    </>
  )
}
