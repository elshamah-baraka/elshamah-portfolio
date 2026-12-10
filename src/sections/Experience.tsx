
import {
  BookOpen,
  Monitor,
  Printer,
  Settings,
} from 'lucide-react'

const responsibilities = [
  {
    icon: BookOpen,
    title: 'Teaching & learning',
    description:
      'Teaching Mathematics, Computer Studies and ICT under the CBC curriculum.',
  },
  {
    icon: Monitor,
    title: 'ICT Infrastructure Support',
    description:
      'Managing computer labaratories, including Windows installation, configuration and troubleshooting.',
  },
  {
    icon: Printer,
    title: 'Technical support',
    description:
      'Providing first-line support to staff, configuring printers and projectors, and resolving common software and driver issues.',
  },
  {
    icon: Settings,
    title: 'ICT equipment & maintenance',
    description:
      'Advising on computer and printer procurement, checking delivered equipment and carrying out basic RAM and storage upgrades.',
  },
]

function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-line px-6 py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            04/ Experience
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Practical experience beyond software development.
          </h2>
        </div>

        <article className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Education & ICT operations
            </p>

            <h3 className="mt-4 text-2xl font-semibold tracking-tight">
              Mathematics & Computer Studies Teacher
            </h3>

            <p className="mt-2 text-sm text-muted">
              Secondary school · Kenya
            </p>

            <p className="mt-1 text-sm text-muted">
              Approximately 18 months
            </p>

            <span className="mt-6 inline-flex border border-line px-3 py-2 text-xs text-muted">
              Teaching & ICT Support
            </span>
          </div>

          <div className="space-y-7">
            {responsibilities.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="flex gap-5 border-b border-line pb-7 last:border-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-surface">
                    <Icon size={19} className="text-accent" />
                  </div>

                  <div>
                    <h4 className="font-semibold text-ink">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </article>
      </div>
    </section>
  )
}

export default Experience
