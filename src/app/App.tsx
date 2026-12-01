import { About } from './components/About'
import { AllProjects } from './components/AllProjects'
import { Contact } from './components/Contact'
import { Credentials } from './components/Credentials'
import { FeaturedWork } from './components/FeaturedWork'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { ScrollProgress } from './components/ScrollProgress'
import { SiteBackdrop } from './components/SiteBackdrop'
import { Stack } from './components/Stack'
import { usePointerFlow } from './usePointerFlow'

export function App() {
  usePointerFlow()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteBackdrop />
      <ScrollProgress />
      <Nav />

      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <FeaturedWork />
        <AllProjects />
        <Stack />
        <Credentials />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
