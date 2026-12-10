
import { ArrowUpRight, GraduationCap, Code2, Layers3 } from 'lucide-react'

const focusAreas = [
  'Backend development',
  'API design',
  'Database design',
  'Application architecture',
  'Fullstack development',
  'System reliability',
]

function About() {
  return (
    <section id="about" className="border-t border-line px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            01 / About
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Engineering with curiosity, structure and purpose.
          </h2>
        </div>

        <div className="grid gap-16 md:grid-cols-2">
          <div className="space-y-6">
            <p className="text-lg leading-8 text-ink">
              I have a background in Mathematics and Computer Science, with a growing focus on backend engineering and software systems.
              My interests lie in backend engineering,
              application architecture and building systems that are
              reliable, maintainable and useful.
            </p>

            <p className="leading-8 text-muted">
              I enjoy understanding how applications work end to end:
              how requests move through an application, how data is
              structured, how services interact and how individual
              components fit into a coherent system.
            </p>

            <p className="leading-8 text-muted">
              Beyond software development, I have practical experience
              supporting ICT operations in a school environment, including
              computer laboratory administration, troubleshooting,
              configuration and first-line technical support.
            </p>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-accent hover:gap-3 transition-all"
            >
              Explore my projects
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="space-y-10">
            <div className="border border-line bg-surface p-7">
              <div className="mb-5 flex items-center gap-3">
                <GraduationCap className="text-accent" size={22} />
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                  Education
                </p>
              </div>

              <h3 className="text-lg font-semibold">
                BSc Mathematics & Computer Science
              </h3>

              <p className="mt-2 text-sm text-muted">
                Kenyatta University
              </p>

              <p className="mt-1 text-sm text-muted">
                Class of 2025
              </p>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-3">
                <Code2 className="text-accent" size={21} />
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                  Engineering interests
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="border border-line bg-surface px-4 py-2 text-sm text-muted"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-line pt-6">
              <div className="flex items-center gap-3">
                <Layers3 className="text-accent" size={21} />
                <p className="text-sm font-medium text-ink">
                  Interested in the bigger picture, not just the code.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
