import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Background from './components/Background'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="backdrop-atmosphere" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Background />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </MotionConfig>
  )
}
