import { useEffect, useState } from 'react'
import { FileText, Heart, LayoutDashboard, Search, Settings, LogOut, Menu, X } from 'lucide-react'
import logo from '../../assets/SN.png'

const sections = [
  {
    title: 'Workspace',
    links: [
      { label: 'Dashboard', href: '#dashboard', icon: LayoutDashboard },
      { label: 'Notes', href: '#notes', icon: FileText },
      { label: 'Favorites', href: '#favorites', icon: Heart },
    ],
  },
  {
    title: 'Account',
    links: [{ label: 'Settings', href: '#settings', icon: Settings }],
  },
]

const activeLabelFromHash = () =>
  sections.flatMap((section) => section.links).find((link) => link.href === window.location.hash)?.label || 'Dashboard'

export default function DashboardSidebar({ user, onLogout }) {
  const [active, setActive] = useState(activeLabelFromHash)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const syncActive = () => setActive(activeLabelFromHash())
    window.addEventListener('hashchange', syncActive)
    return () => window.removeEventListener('hashchange', syncActive)
  }, [])

  return (
    <>
      <button onClick={() => setIsOpen(true)} aria-label="Open navigation" className="fixed left-5 top-5 z-30 grid size-10 place-items-center rounded-xl bg-white/80 text-slate-900 shadow-sm backdrop-blur lg:hidden"><Menu className="size-5" /></button>
      {isOpen && <button onClick={() => setIsOpen(false)} aria-label="Close navigation" className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 flex-col overflow-hidden border-r border-white/70 bg-white/90 px-4 py-5 text-slate-900 shadow-[8px_0_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl ${isOpen ? 'flex' : 'hidden'} lg:z-10 lg:flex lg:bg-white/55`}>
      <button onClick={() => setIsOpen(false)} aria-label="Close navigation" className="ml-auto grid size-8 place-items-center rounded-lg hover:bg-slate-100 lg:hidden"><X className="size-4" /></button>
      <div className="w-full">
        

<a
  href="#dashboard"
  className="relative flex items-center gap-2 px-1 pb-4"
>
  <img
    src={logo}
    alt="StackNote"
    className="h-15 w-auto max-w-full object-contain"
  />

  <span className="font-['Poppins'] text-xl font-extrabold tracking-tight text-[#0F172B] mt-1">
    Stack<span className="font-medium text-slate-500">Notes</span>
  </span>
</a>

<hr className="mb-2 border-slate-300/80" />



        <label className="group mt-3 flex h-10 items-center gap-2 rounded-lg border border-white bg-white px-3 text-slate-500 transition-all duration-200 focus-within:border-slate-300 focus-within:bg-white/85">
          <Search className="size-4 shrink-0 text-slate-500" />
          <input
            className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
            placeholder="Search anything..."
          />
          <kbd className="rounded-md bg-white/15 px-1.5 py-0.5 text-[10px] text-white">⌘ K</kbd>
        </label>
      </div>

      <nav className="relative mt-5 flex flex-col gap-5">
        {sections.map((section) => (
          <div key={section.title}>
            <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {section.title}
            </p>
            <div className="mt-2 space-y-1">
              {section.links.map(({ label, href, icon: Icon }) => {
                const isActive = active === label
                return (
                  <a
                    key={label}
                    href={href}
                    onClick={() => { setActive(label); setIsOpen(false) }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-slate-600 transition-colors ${
                      isActive ? 'bg-white text-slate-950 ring-1 ring-white' : 'hover:bg-white/60 hover:text-slate-900'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full bg-slate-900" />
                    )}
                    <Icon className="size-3.5" />
                    {label}
                  </a>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      
<div className="relative mt-auto flex items-center gap-2 rounded-xl bg-slate-900 p-2 text-white shadow-[0_10px_22px_-14px_rgba(15,23,42,0.8)]">
  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-200 text-xs font-bold text-slate-900">{user?.name?.[0]?.toUpperCase()}</span>
  <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">{user?.name}</p><p className="truncate text-[10px] text-slate-300">{user?.email || 'StackNote member'}</p></div>
  <button onClick={() => { setIsOpen(false); onLogout() }} aria-label="Log out" className="grid size-8 place-items-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white"><LogOut className="size-4" /></button>
</div>

      </aside>
    </>
  )
}
