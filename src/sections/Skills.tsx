
import { ArrowUpRight } from 'lucide-react'
import { skillGroups } from '../data/Skills'

function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-line px-6 py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            03 / Technical capabilities
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Tools and technologies behind the work.
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">
            My technical toolkit spans backend development,
            data management, frontend engineering and the
            infrastructure fundamentals that support modern
            software systems.
          </p>
        </div>

        <div className="grid gap-x-12 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.id}
              className="border-t border-line py-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="mb-3 text-xs font-semibold tracking-widest text-accent">
                    {group.number}
                  </p>

                  <h3 className="text-xl font-semibold tracking-tight">
                    {group.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    {group.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="mt-1 shrink-0 text-muted"
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-line bg-surface px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
