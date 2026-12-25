import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Download, Mail } from 'lucide-react'
import { assets, links } from '../data/content'
import { CredlyIcon, GitHubIcon, LinkedInIcon, TableauIcon } from './icons/BrandIcons'
import { RevealGroup, RevealItem } from './motion/Reveal'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    document.body.removeChild(ta)
    return ok
  }
}

export default function Contact() {
  const [toast, setToast] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onCopy = async () => {
    if (await copyText(links.email)) {
      setToast(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setToast(false), 2500)
    }
  }

  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <RevealGroup className="glass p-6 sm:p-10">
        <RevealItem>
          <p className="pill inline-flex max-w-full items-center gap-2 px-4 py-1.5 text-xs font-medium sm:text-sm">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>Open to New Opportunities • Jakarta / Remote</span>
          </p>
        </RevealItem>
        <RevealItem>
          <h2 className="mt-5 text-2xl sm:text-4xl">Contact</h2>
        </RevealItem>
        <RevealItem>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-200">
            Interested in discussing a role, internship, or project collaboration? Reach out directly via email or
            connect through the links below.
          </p>
        </RevealItem>
        <RevealItem>
          <p className="mt-4 break-all text-sm text-zinc-400">{links.email}</p>
        </RevealItem>
        <RevealItem>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={onCopy} className="btn-primary px-6 py-3 text-sm">
              <Copy className="h-4 w-4" aria-hidden="true" /> Copy Email
            </button>
            <a href={`mailto:${links.email}`} className="pill px-6 py-3 text-sm font-semibold">
              <Mail className="h-4 w-4" aria-hidden="true" /> Send Email
            </a>
            <a href={assets.cv} download className="pill px-6 py-3 text-sm font-semibold">
              <Download className="h-4 w-4" aria-hidden="true" /> Download CV (PDF)
            </a>
          </div>
        </RevealItem>
        <RevealItem>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={links.linkedin} {...ext} className="pill px-4 py-2 text-sm">
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
            <a href={links.github} {...ext} className="pill px-4 py-2 text-sm">
              <GitHubIcon className="h-4 w-4" /> GitHub
            </a>
            <a href={links.tableauProfile} {...ext} className="pill px-4 py-2 text-sm">
              <TableauIcon className="h-4 w-4" /> Tableau Public
            </a>
            <a href={links.credly} {...ext} className="pill px-4 py-2 text-sm">
              <CredlyIcon className="h-4 w-4" /> Credly
            </a>
          </div>
        </RevealItem>
      </RevealGroup>
      <p className="mt-8 text-center text-xs text-zinc-500">© 2026 Satria Barintama Suryaputra · Jakarta, Indonesia</p>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 transition duration-300 ${
          toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <div className="flex items-center gap-2 rounded-full border border-white/[0.14] bg-black/60 px-5 py-3 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
          <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          {toast ? 'Email copied to clipboard' : ''}
        </div>
      </div>
    </section>
  )
}
