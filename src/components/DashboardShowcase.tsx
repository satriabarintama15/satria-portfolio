import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { links } from '../data/content'
import TableauEmbed, { type EmbedStatus } from './TableauEmbed'
import { RevealGroup, RevealItem } from './motion/Reveal'

const tech = ['Tableau Public', 'Python (Pandas ETL)', 'Data Auditing', 'Business Intelligence']

const kpis = [
  ['$2,326,534', 'Total Sales'],
  ['$292,297', 'Total Profit'],
  ['12.6%', 'Profit Margin'],
  ['5,111', 'Orders'],
  ['$455', 'Avg Order Value'],
  ['5.8%', 'Order Return Rate'],
]

const statusView: Record<EmbedStatus, { dot: string; label: string }> = {
  loading: { dot: 'bg-amber-400 animate-pulse', label: 'Loading…' },
  live: { dot: 'bg-emerald-400', label: 'Live · Interactive' },
  failed: { dot: 'bg-zinc-500', label: 'Static preview' },
}

export default function DashboardShowcase() {
  const [status, setStatus] = useState<EmbedStatus>('loading')
  const sv = statusView[status]

  return (
    <div id="superstore-dashboard" className="mt-16 scroll-mt-24 sm:mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t border-white/[0.08] pt-14 sm:pt-16">
          <RevealGroup>
            <RevealItem>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Featured Interactive Dashboard
              </p>
              <h3 className="mt-2 text-2xl sm:text-4xl">
                Superstore Executive Sales, Profitability &amp; Return Analysis (2020–2023)
              </h3>
            </RevealItem>
            <RevealItem>
              <ul className="mt-5 flex flex-wrap gap-2">
                {tech.map((t) => (
                  <li key={t} className="pill px-3 py-1 text-xs">{t}</li>
                ))}
              </ul>
            </RevealItem>
          </RevealGroup>
        </div>

        <RevealGroup className="mt-8 grid gap-4 lg:grid-cols-3">
          <RevealItem className="glass min-w-0 p-6">
            <h3 className="text-lg">Scope &amp; Headline Metrics</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Audited 10,194 US &amp; Canada line items into a single source of truth by deduplicating regional
              spreadsheets and joining regional manager and return records.
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-2">
              {kpis.map(([v, l]) => (
                <div key={l} className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5">
                  <dt className="text-[11px] text-zinc-400">{l}</dt>
                  <dd className="text-sm font-bold text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </RevealItem>
          <RevealItem className="glass min-w-0 p-6">
            <h3 className="text-lg">The West Region Paradox</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              West (managed by Sadie Pawthornee) generated the highest sales (<b className="text-white">$739,814</b>)
              but recorded an <b className="text-white">11.6%</b> order return rate — nearly 4x higher than Central
              (3.3%), East (3.0%), and South (2.9%).
            </p>
          </RevealItem>
          <RevealItem className="glass min-w-0 p-6">
            <h3 className="text-lg">Profit Drivers vs. Loss-Makers</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Technology (<i>Copiers</i> <b className="text-white">$56,094</b>, <i>Phones</i>{' '}
              <b className="text-white">$45,051</b>) and <i>Paper</i> (<b className="text-white">$34,512</b>) generated
              the highest profits, whereas three sub-categories posted net losses:{' '}
              <b className="text-white">Tables (-$17,753)</b>, <b className="text-white">Bookcases (-$3,632)</b>, and{' '}
              <b className="text-white">Supplies (-$1,171)</b>.
            </p>
          </RevealItem>
        </RevealGroup>
      </div>

      <div className="mx-auto mt-8 max-w-[1520px] px-2 sm:px-6">
        <RevealGroup>
          <RevealItem plain>
            <div className="glass-strong overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-white/[0.04] px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="hidden gap-1.5 sm:flex" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </span>
                  <span className="truncate text-sm font-medium text-zinc-200">Superstore Executive Portfolio</span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-zinc-400" data-embed-status={status}>
                    <span className={`h-2 w-2 rounded-full ${sv.dot}`} aria-hidden="true" />
                    {sv.label}
                  </span>
                </div>
                <a
                  href={links.tableauViz}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill px-3 py-1.5 text-xs font-medium"
                >
                  <span className="hidden sm:inline">Open Fullscreen on Tableau Public</span>
                  <span className="sm:hidden">Open</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="p-2 sm:p-3">
                <div className="relative overflow-hidden rounded-xl bg-white">
                  <TableauEmbed onStatusChange={setStatus} />
                </div>
              </div>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </div>
  )
}
