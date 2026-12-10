
import Navbar from './components/layout/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Skills from './sections/Skills'
import Writing from './sections/Writing'
import Contact from './sections/Contact'

function App() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Writing />
      <Contact />
    </main>
  )
}

export default App
