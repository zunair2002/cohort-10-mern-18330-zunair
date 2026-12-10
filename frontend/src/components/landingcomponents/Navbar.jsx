import { useEffect, useState } from 'react'

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Community', href: '#about' },
]

function Navbar() {
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const syncActive = () => setActive(navigationLinks.find((link) => link.href === window.location.hash)?.label || 'Home')
    syncActive()
    window.addEventListener('hashchange', syncActive)
    return () => window.removeEventListener('hashchange', syncActive)
  }, [])

  return (
    <header className="fixed inset-x-0 top-4 z-50 mx-auto w-[calc(100%-40px)] max-w-7xl md:w-4/5">
      <div className="flex h-14 items-center justify-between rounded-full border border-stone-200/80 bg-stone-50/95 px-3 shadow-[0_6px_24px_-12px_#33415555] backdrop-blur-xl lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-4">

        <a href="#home" onClick={() => { setActive('Home'); setOpen(false) }} aria-label="StackNote home" className="relative flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-xl bg-slate-800 text-sm font-bold text-white">
            S
          </span>
          <span className="text-base font-semibold tracking-tight text-slate-900">StackNote</span>
        </a>

        <nav aria-label="Main navigation" className="relative hidden items-center gap-1 lg:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                active === link.label
                  ? 'bg-stone-200/70 text-slate-950'
                  : 'text-slate-600 hover:bg-white/50 hover:text-slate-900'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-1.5">
          <a href="#sign-in" className="hidden px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-slate-900 sm:block">
            Log in
          </a>
          <a href="#sign-up" onClick={() => setOpen(false)} className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/15">
            Sign up
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="stacknote-mobile-menu"
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/50 text-slate-900 lg:hidden"
          >
            <span className="relative block h-3.5 w-4">
              <span className={`absolute left-0 h-0.5 w-4 rounded-full bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-4 rounded-full bg-current transition-opacity ${open ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`absolute left-0 h-0.5 w-4 rounded-full bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>

      <div id="stacknote-mobile-menu" hidden={!open} onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(false)
          event.currentTarget.parentElement.querySelector('button').focus()
        }
      }} className="mt-2 rounded-2xl border border-stone-200 bg-stone-50 p-1 shadow-lg lg:hidden">
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1 p-2">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                setActive(link.label)
                setOpen(false)
              }}
              className={`rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                active === link.label
                  ? 'bg-white/70 text-slate-900'
                  : 'text-slate-600 hover:bg-white/50 hover:text-slate-900'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="#sign-in" onClick={() => setOpen(false)} className="rounded-2xl border-t border-stone-200 px-4 py-3 text-sm font-semibold sm:hidden">Log in</a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
