import { backgroundLead, backgroundParagraphs, credentials, experience } from '../data/content'
import { RevealGroup, RevealItem } from './motion/Reveal'

export default function Background() {
  return (
    <section id="background" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <RevealGroup className="glass space-y-5 p-6 sm:p-10" stagger={0.12}>
        <RevealItem>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Background</p>
        </RevealItem>
        <RevealItem>
          <h2 className="text-2xl font-semibold leading-snug text-white md:text-3xl">{backgroundLead}</h2>
        </RevealItem>
        {backgroundParagraphs.map((p) => (
          <RevealItem key={p.slice(0, 24)}>
            <p className="leading-relaxed text-zinc-300">{p}</p>
          </RevealItem>
        ))}
      </RevealGroup>

      <RevealGroup className="mt-4 grid gap-4 lg:grid-cols-2">
        <RevealItem className="glass min-w-0 p-6 sm:p-8">
          <h3 className="text-xl">Experience</h3>
          <ul className="mt-5 space-y-6">
            {experience.map((e) => (
              <li key={e.role} className="border-l border-white/15 pl-4">
                <p className="font-semibold text-white">{e.role}</p>
                <p className="text-sm text-zinc-300">{e.org}</p>
                <p className="mt-0.5 text-xs italic text-zinc-400">{e.period}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200">{e.text}</p>
              </li>
            ))}
          </ul>
        </RevealItem>
        <RevealItem className="glass min-w-0 p-6 sm:p-8">
          <h3 className="text-xl">Education &amp; Credentials</h3>
          <ul className="mt-5 space-y-6">
            {credentials.map((c) => (
              <li key={c.title} className="border-l border-white/15 pl-4">
                <p className="font-semibold text-white">{c.title}</p>
                <p className="mt-0.5 text-sm text-zinc-300">
                  {c.detail}
                  {c.href && (
                    <>
                      {' '}
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">
                        View on Credly
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </RevealItem>
      </RevealGroup>
    </section>
  )
}
