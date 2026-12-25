import { projects } from '../data/content'
import DashboardShowcase from './DashboardShowcase'
import { RevealGroup, RevealItem } from './motion/Reveal'

export default function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealGroup>
          <RevealItem>
            <h2 className="text-2xl sm:text-4xl">Selected Data Science &amp; Analytics Projects</h2>
          </RevealItem>
        </RevealGroup>
        <RevealGroup className="mt-8 grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <RevealItem key={p.title} className="glass min-w-0 p-6">
              <h3 className="text-lg leading-snug">{p.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="pill px-3 py-1 text-xs">{t}</li>
                ))}
              </ul>
              <dl className="mt-5 space-y-3 text-sm leading-relaxed">
                {[
                  ['Objective', p.objective],
                  ['Approach', p.approach],
                  ['Output', p.output],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-400">{k}</dt>
                    <dd className="mt-0.5 text-zinc-200">{v}</dd>
                  </div>
                ))}
              </dl>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
      <DashboardShowcase />
    </section>
  )
}
