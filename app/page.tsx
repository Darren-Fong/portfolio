import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Competitions from '@/components/sections/Competitions'
import Organisations from '@/components/sections/Organisations'
import Gallery from '@/components/sections/Gallery'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <About />
      <Projects />
      <Competitions />
      <Organisations />
      <Gallery />
      <Contact />
    </div>
  )
}
