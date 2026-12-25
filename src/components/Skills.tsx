import { skills } from '../data/content'
import { RevealGroup, RevealItem } from './motion/Reveal'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <RevealGroup>
        <RevealItem>
          <h2 className="text-2xl sm:text-4xl">Skills &amp; Technical Stack</h2>
        </RevealItem>
      </RevealGroup>
      <RevealGroup className="mt-8 grid gap-4 md:grid-cols-3">
        {skills.map((s) => (
          <RevealItem key={s.title} className="glass min-w-0 p-6">
            <h3 className="text-lg">{s.title}</h3>
            <p className="mt-2 text-sm italic leading-relaxed text-zinc-400">{s.context}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.pills.map((p) => (
                <li key={p} className="pill px-3 py-1 text-xs">{p}</li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
