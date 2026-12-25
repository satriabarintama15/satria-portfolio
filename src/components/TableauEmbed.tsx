import { useEffect, useRef, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { assets, links, tableauEmbed } from '../data/content'

export type EmbedStatus = 'loading' | 'live' | 'failed'

/**
 * Mounts the Tableau Public embed automatically. The viz is built imperatively
 * (same structure as the official snippet). Building is deferred with setTimeout(0)
 * so React StrictMode's first, immediately-cleaned-up mount never inserts anything,
 * which prevents duplicate dashboards.
 */
export default function TableauEmbed({ onStatusChange }: { onStatusChange?: (s: EmbedStatus) => void }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const cbRef = useRef(onStatusChange)
  const [status, setStatus] = useState<EmbedStatus>('loading')

  useEffect(() => {
    cbRef.current = onStatusChange
  })

  useEffect(() => {
    cbRef.current?.(status)
  }, [status])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let isLive = false
    let observer: MutationObserver | undefined
    const timers: number[] = []

    const build = () => {
      if (host.querySelector('.tableauPlaceholder')) return
      const narrow = host.offsetWidth <= 500
      const height = narrow ? '727px' : '957px'
      host.style.height = height

      const placeholder = document.createElement('div')
      placeholder.className = 'tableauPlaceholder'
      placeholder.id = tableauEmbed.placeholderId
      placeholder.style.position = 'relative'

      const viz = document.createElement('object')
      viz.className = 'tableauViz'
      viz.style.display = 'none'
      viz.style.width = '100%'
      viz.style.height = height
      for (const [name, value] of Object.entries(tableauEmbed.params)) {
        const param = document.createElement('param')
        param.setAttribute('name', name)
        param.setAttribute('value', value)
        viz.appendChild(param)
      }
      placeholder.appendChild(viz)
      host.appendChild(placeholder)

      observer = new MutationObserver(() => {
        const iframe = host.querySelector('iframe')
        if (!iframe) return
        observer?.disconnect()
        iframe.addEventListener('load', () => {
          timers.push(
            window.setTimeout(() => {
              isLive = true
              setStatus('live')
            }, 800),
          )
        })
      })
      observer.observe(host, { childList: true, subtree: true })

      const script = document.createElement('script')
      script.src = tableauEmbed.scriptSrc
      placeholder.insertBefore(script, viz)

      timers.push(
        window.setTimeout(() => {
          if (!isLive) setStatus('failed')
        }, 20000),
      )
    }

    timers.push(window.setTimeout(build, 0))

    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      observer?.disconnect()
      host.replaceChildren()
    }
  }, [])

  return (
    <div className="relative w-full">
      <div ref={hostRef} className="w-full" style={{ height: 727 }} />
      <img
        src={assets.dashboard}
        alt="Superstore Executive Portfolio Dashboard preview"
        width={1439}
        height={899}
        className={`absolute inset-0 h-full w-full bg-white object-contain object-top transition-opacity duration-700 ${
          status === 'live' ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      />
      {status !== 'live' && (
        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-black/70 px-3 py-1.5 text-xs text-white backdrop-blur">
          {status === 'loading' ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              Loading interactive dashboard…
            </>
          ) : (
            <>
              Interactive view unavailable ·{' '}
              <a href={links.tableauViz} target="_blank" rel="noopener noreferrer" className="underline">
                Open on Tableau Public ↗
              </a>
            </>
          )}
        </div>
      )}
    </div>
  )
}
