
import {
  ArrowUpRight,
  BookOpen,
  Database,
  Network,
} from 'lucide-react'

import { articles } from '../data/Articles'

const icons = {
  network: Network,
  'book-open': BookOpen,
  database: Database,
}

function Writing() {
  return (
    <section
      id="writing"
      className="border-t border-line px-6 py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              05 / Writing & insights
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Thinking through the engineering process.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-muted">
            Notes and perspectives on software engineering,
            backend systems and the decisions involved in
            building useful applications.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((article) => {
            const Icon = icons[article.icon]

            const isPublished =
              article.status === 'published' && Boolean(article.url)

            const content = (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-accent">
                    {article.number}
                  </span>

                  <Icon size={21} className="text-accent" />
                </div>

                <p className="mt-10 text-xs font-medium uppercase tracking-wider text-muted">
                  {article.category}
                </p>

                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  {article.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                  {article.description}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
                  <span className="text-xs font-medium text-muted">
                    {isPublished
                      ? `Published${article.platform ? ` · ${article.platform}` : ''}`
                      : 'In development'}
                  </span>

                  {isPublished && (
                    <ArrowUpRight
                      size={16}
                      className="text-accent"
                    />
                  )}
                </div>
              </>
            )

            return isPublished ? (
              <a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col border border-line bg-surface p-7 transition-colors hover:border-accent/50"
              >
                {content}
              </a>
            ) : (
              <article
                key={article.id}
                className="flex flex-col border border-line bg-surface p-7 transition-colors hover:border-accent/50"
              >
                {content}
              </article>
            )
          })}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">
            Sharing ideas, documenting decisions and learning in public.
          </p>

          <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
            More writing coming soon
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </section>
  )
}

export default Writing
