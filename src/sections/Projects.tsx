
import { ArrowUpRight, Layers3 } from 'lucide-react'
import { projects } from '../data/Projects'

function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-line px-6 py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              02 / Selected work
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Building ideas into working systems.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-muted">
            A selection of projects reflecting my interests in
            application development, backend engineering and
            software architecture.
          </p>
        </div>

        <div className="space-y-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group border border-line bg-surface p-7 transition-all duration-300 hover:border-accent/40 hover:shadow-lg sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold tracking-widest text-accent">
                    {project.number}
                  </span>

                  <span className="text-xs uppercase tracking-widest text-muted">
                    {project.category}
                  </span>
                </div>

                <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                  {project.status}
                </span>
              </div>

              <div className="mt-10 grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    {project.name}
                  </h3>

                  <p className="mt-5 max-w-xl text-base leading-8 text-muted">
                    {project.description}
                  </p>
                </div>

                <div className="border-t border-line pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <div className="mb-4 flex items-center gap-2">
                    <Layers3 size={17} className="text-accent" />
                    <h4 className="text-xs font-semibold uppercase tracking-widest">
                      Engineering focus
                    </h4>
                  </div>

                  <p className="text-sm leading-7 text-muted">
                    {project.engineering}
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((technology) => (
                    <span
                      key={technology}
                      className="bg-paper px-3 py-2 text-xs font-medium text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
                  Project overview
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
