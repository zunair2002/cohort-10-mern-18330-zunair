import { useEffect, useState } from 'react'
import logo from '../../assets/SN.png'

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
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
  <div className="flex h-[60px] items-center justify-between rounded-full border border-stone-200/80 bg-stone-50/95 px-4 shadow-[0_6px_24px_-12px_#33415555] backdrop-blur-xl lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-5">

    {/* Logo */}
    <a
      href="#dashboard"
      className="flex shrink-0 items-center gap-2"
    >
      <img
        src={logo}
        alt="StackNote"
        className="h-10 w-auto object-contain"
      />
      <span className="font-['Poppins'] text-lg font-extrabold tracking-tight text-[#0F172B] mt-1">
        Stack<span className="font-medium text-slate-500">Notes</span>
      </span>
    </a>

    {/* Desktop Navigation */}
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-1 lg:flex"
    >
      {navigationLinks.map((link) => (
       

<a
  key={link.label}
  href={link.href}
  onClick={() => setActive(link.label)}
  className={`group relative flex flex-col items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
    active === link.label
      ? 'text-[#0F172B]'
      : 'text-slate-600 hover:text-[#0F172B]'
  }`}
>
  {link.label}

  <span
    className={`size-1.5 rounded-full bg-[#0F172B] transition-all duration-300 ${
      active === link.label
        ? 'scale-100 opacity-100'
        : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100'
    }`}
  />
</a>



      ))}
    </nav>

    {/* Right Actions */}
    <div className="flex items-center justify-self-end gap-2">
      <a
        href="#sign-in"
        className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 sm:block"
      >
        Log in
      </a>

      <a
        href="#sign-up"
        onClick={() => setOpen(false)}
        className="rounded-full bg-[#0F172B] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800 hover:shadow-md active:scale-[0.98]"
      >
        Sign up
      </a>

      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="stacknote-mobile-menu"
        onClick={() => setOpen(!open)}
        className="grid size-10 shrink-0 place-items-center rounded-full bg-white/70 text-slate-900 transition-colors hover:bg-slate-200 lg:hidden"
      >
        <span className="relative block h-3.5 w-4">
          <span className={`absolute left-0 h-0.5 w-4 rounded-full bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
          <span className={`absolute left-0 top-1.5 h-0.5 w-4 rounded-full bg-current transition-opacity ${open ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`absolute left-0 h-0.5 w-4 rounded-full bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
        </span>
      </button>
    </div>
  </div>

  {/* Mobile Menu */}
  <div
    id="stacknote-mobile-menu"
    hidden={!open}
    onKeyDown={(event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        event.currentTarget.parentElement.querySelector('button').focus()
      }
    }}
    className="mt-2 rounded-2xl border border-stone-200 bg-stone-50 p-2 shadow-lg lg:hidden"
  >
    <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
      {navigationLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          onClick={() => {
            setActive(link.label)
            setOpen(false)
          }}
          className={`rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
            active === link.label
              ? 'bg-[#0F172B] text-white shadow-sm'
              : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
          }`}
        >
          {link.label}
        </a>
      ))}

      <a
        href="#sign-in"
        onClick={() => setOpen(false)}
        className="rounded-lg border-t border-stone-200 px-4 py-3 text-sm font-semibold text-slate-600 sm:hidden"
      >
        Log in
      </a>
    </nav>
  </div>
</header>

  )
}

export default Navbar
