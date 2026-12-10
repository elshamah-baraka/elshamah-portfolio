
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
} from 'lucide-react'

import {
  SiGithub,
  SiMedium,
  SiDevdotto,
} from 'react-icons/si'

import { FaLinkedinIn } from 'react-icons/fa6'


import { socials } from '../data/socials'

function Contact() {
  return (
    <>
      <section
        id="contact"
        className="border-t border-line px-6 py-28 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            06 / Get in touch
          </p>

          <div className="grid gap-12 md:grid-cols-2 md:items-end">
            <div>
              <h2 className="max-w-2xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Have a project or opportunity in mind?
              </h2>

              <p className="mt-6 max-w-lg text-base leading-8 text-muted">
                I'm open to conversations around software engineering,
                backend development, technical opportunities and
                meaningful collaborations.
              </p>
            </div>

            <div className="md:justify-self-end">
              <a
                href={`mailto:${socials.email}`}
                className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-accent"
              >
                <Mail size={17} />
                Get in touch
                <ArrowUpRight size={18} />
              </a>

              <p className="mt-4 text-xs text-muted">
                Kenya · Open to professional opportunities
              </p>
            </div>
          </div>

          <div className="mt-20 grid gap-5 border-t border-line pt-8 sm:grid-cols-3">
            <a
              href={socials.email ? `mailto:${socials.email}` : '#'}
              className="group flex items-center gap-4"
            >
              <Mail size={20} className="text-accent" />

              <div>
                <p className="text-sm font-semibold text-ink">
                  Email
                </p>
                <p className="mt-1 text-xs text-muted group-hover:text-accent">
                  {socials.email}
                </p>
              </div>
            </a>

            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4"
            >
              <FaLinkedinIn size={20} className="text-accent" />

              <div>
                <p className="text-sm font-semibold text-ink">
                  LinkedIn
                </p>
                <p className="mt-1 text-xs text-muted group-hover:text-accent">
                  Professional profile
                </p>
              </div>
            </a>

            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4"
            >
              <SiGithub size={20} className="text-accent" />

              <div>
                <p className="text-sm font-semibold text-ink">
                  GitHub
                </p>
                <p className="mt-1 text-xs text-muted group-hover:text-accent">
                  Projects & repositories
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line px-6 py-7 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-ink">
              Elshamah Baraka<span className="text-accent">.</span>
            </p>

            <p className="mt-1 text-xs text-muted">
              Backend & Systems Engineer
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted transition-colors hover:text-accent"
            >
              <SiGithub size={18} />
            </a>

            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted transition-colors hover:text-accent"
            >
              <FaLinkedinIn size={18} />
            </a>

            <a
              href={socials.medium}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Medium"
              className="text-muted transition-colors hover:text-accent"
            >
              <SiMedium size={18} />
            </a>

            <a
              href={socials.dev}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="DEV Community"
              className="text-muted transition-colors hover:text-accent"
            >
              <SiDevdotto size={18} />
            </a>

            <a
              href="#home"
              className="ml-2 inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-accent"
            >
              Back to top
              <ArrowUp size={14} />
            </a>
          </div>
        </div>

        <div className="mx-auto mt-7 max-w-6xl border-t border-line pt-5">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Elshamah Baraka. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  )
}

export default Contact
