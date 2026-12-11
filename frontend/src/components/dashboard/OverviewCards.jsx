import { ArrowUpRight, CalendarDays, FileText, FolderOpen, ListTodo, Search, Star } from 'lucide-react'

const cards = [
  { title: 'Quick notes', text: 'Capture an idea before it slips away.', icon: FileText, tint: 'from-sky-100 to-sky-50', iconBg: 'from-sky-400 to-sky-600' },
  { title: 'My tasks', text: 'Stay focused on today’s priorities.', icon: ListTodo, tint: 'from-emerald-100 to-emerald-50', iconBg: 'from-emerald-400 to-emerald-600' },
  { title: 'Weekly plan', text: 'Make space for your important work.', icon: CalendarDays, tint: 'from-amber-100 to-amber-50', iconBg: 'from-amber-400 to-orange-500' },
  { title: 'Find anything', text: 'Search notes, tasks, and ideas quickly.', icon: Search, tint: 'from-violet-100 to-violet-50', iconBg: 'from-violet-400 to-violet-600' },
  { title: 'Favorites', text: 'Keep your most useful notes close.', icon: Star, tint: 'from-rose-100 to-rose-50', iconBg: 'from-rose-400 to-rose-600' },
  { title: 'Projects', text: 'Organize work into clear collections.', icon: FolderOpen, tint: 'from-indigo-100 to-indigo-50', iconBg: 'from-indigo-400 to-indigo-600' },
]

export default function OverviewCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map(({ title, text, icon: Icon, tint, iconBg }) => (
        <article
          key={title}
          className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/50 p-3 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-white hover:shadow-[0_20px_50px_-15px_rgba(129,140,248,0.4)]"
        >
          <div className={`grid h-24 place-items-center rounded-2xl bg-linear-to-br ${tint}`}>
            <span className={`grid size-12 place-items-center rounded-2xl bg-linear-to-br ${iconBg} text-white shadow-lg shadow-slate-900/10 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-110`}>
              <Icon className="size-6" />
            </span>
          </div>

          <div className="px-3 pt-4 pb-2">
            <h2 className="text-base font-bold tracking-tight text-slate-900">{title}</h2>
            <p className="mt-1 min-h-10 text-sm leading-5 text-slate-500">{text}</p>
            <button className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors group-hover:bg-slate-900 group-hover:text-white">
              Open
              <ArrowUpRight className="size-3.5" />
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}