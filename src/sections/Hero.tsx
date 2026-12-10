
import { ArrowDown, ArrowUpRight } from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[calc(90vh-76px)] items-center px-6 py-24 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <p className="text-sm font-bold tracking-wide text-ink">
           Elshamah Baraka
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
           Backend & Systems Engineer · Kenya
          </p>
        </div>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-8xl">
          Building software systems with{' '}
          <span className="text-accent">thoughtful engineering.</span>
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-2 md:items-end">
          
       <p className="max-w-xl text-base leading-8 text-muted md:text-lg">
        I'm a software engineer focused on backend development,
        application architecture and building reliable software
        systems. I work primarily with TypeScript, Node.js and
        PostgreSQL, with an interest in scalable backend design,
        APIs and the infrastructure that supports modern applications.
       </p>


          <div className="flex flex-wrap gap-4 md:justify-end">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-1"
            >
              Explore my work
              <ArrowUpRight size={17} />
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              More about me
              <ArrowDown size={16} />
            </a>
          </div>
        </div>

        <div className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            Backend development
          </p>
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            API & systems design
          </p>
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            System architecture
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
