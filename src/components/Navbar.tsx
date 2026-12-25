import { useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { assets } from '../data/content'

const items = [
  { label: 'Overview', href: '#overview' },
  { label: 'Background', href: '#background' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Primary"
        className="mx-auto max-w-5xl rounded-full border border-white/[0.10] bg-black/[0.38] px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_16px_40px_-16px_rgba(0,0,0,0.7)] backdrop-blur-xl backdrop-saturate-150"
      >
        <div className="flex items-center justify-between gap-2">
          <a href="#overview" className="whitespace-nowrap pl-3 text-sm font-bold tracking-tight text-white">
            Satria Barintama
          </a>
          <ul className="hidden items-center gap-1 lg:flex">
            {items.map((i) => (
              <li key={i.href}>
                <a href={i.href} className="rounded-full px-3 py-1.5 text-sm text-zinc-300 transition hover:bg-white/[0.10] hover:text-white">
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-2">
            <a href={assets.cv} download className="pill whitespace-nowrap px-3.5 py-1.5 text-sm font-medium sm:px-4">
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Download CV</span>
              <span className="sm:hidden">CV</span>
            </a>
            <button
              type="button"
              className="pill h-9 w-9 shrink-0 lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {open && (
          <ul className="mt-2 grid gap-1 border-t border-white/10 pt-2 lg:hidden">
            {items.map((i) => (
              <li key={i.href}>
                <a
                  href={i.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-2.5 text-sm text-zinc-200 hover:bg-white/[0.10]"
                >
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}
