import { useState } from 'react'
import { ChevronDown, FileText, Heart, LayoutDashboard, ListTodo, LogOut, Search, Settings } from 'lucide-react'

const sections = [
  {
    title: 'Workspace',
    links: [
      { label: 'Dashboard', href: '#dashboard', icon: LayoutDashboard },
      { label: 'Notes', href: '#notes', icon: FileText },
      { label: 'Tasks', href: '#tasks', icon: ListTodo },
      { label: 'Favorites', href: '#favorites', icon: Heart },
    ],
  },
  {
    title: 'Account',
    links: [{ label: 'Settings', href: '#settings', icon: Settings }],
  },
]

export default function DashboardSidebar({ user, onLogout }) {
  const [active, setActive] = useState('Dashboard')

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col overflow-hidden border-r border-white/10 bg-[#0F172B] px-4 py-5 text-white shadow-[8px_0_32px_-12px_rgba(15,23,43,0.5)] lg:flex">
      <div className="w-full">
        <a href="#dashboard" className="relative flex items-center gap-2 px-1 pb-4 text-white">
          <span className="grid size-7 place-items-center rounded-md bg-white text-xs font-bold text-[#0F172B]">S</span>
          <span className="text-sm font-bold tracking-tight">StackNote</span>
          <ChevronDown className="size-3 text-white" />
        </a>

        <label className="group mt-3 flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 text-white transition-all duration-200 focus-within:border-white/30 focus-within:bg-white/15">
          <Search className="size-4 shrink-0 text-white" />
          <input
            className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-white outline-none placeholder:font-normal placeholder:text-white/50"
            placeholder="Search anything..."
          />
          <kbd className="rounded-md bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold text-white">⌘K</kbd>
        </label>
      </div>

      <nav className="relative mt-5 flex flex-col gap-5">
        {sections.map((section) => (
          <div key={section.title}>
            <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-white/50">
              {section.title}
            </p>
            <div className="mt-2 space-y-1">
              {section.links.map(({ label, href, icon: Icon }) => {
                const isActive = active === label
                return (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setActive(label)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] font-medium text-white transition-colors ${
                      isActive ? 'bg-white/15 ring-1 ring-white/10' : 'hover:bg-white/10'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full bg-white" />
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

      <div className="relative mt-auto flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 p-2">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-xs font-semibold text-[#0F172B]">
          {user.name?.[0]?.toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-white">{user.name}</p>
          <p className="truncate text-[10px] text-white/60">{user.email}</p>
        </div>
        <button
          onClick={onLogout}
          aria-label="Log out"
          className="grid size-8 place-items-center rounded-lg text-white transition-colors hover:bg-white/15"
        >
          <LogOut className="size-4" />
        </button>
      </div>
    </aside>
  )
}