import { ChevronRight, FileText } from 'lucide-react'

const notes = [
  { title: 'Project kickoff ideas', updated: 'Updated today' },
  { title: 'Design system checklist', updated: 'Updated today' },
  { title: 'Weekly review', updated: 'Updated today' },
]

export default function RecentNotes() {
  return (
    <section className="rounded-3xl border border-white/70 bg-white/50 p-5 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">Recent notes</h2>
        <a href="#notes" className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900">
          View all
        </a>
      </div>

      <div className="mt-4 space-y-1">
        {notes.map((note) => (
          <a
            key={note.title}
            href="#notes"
            className="group flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-white/70"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-indigo-100 to-sky-100 text-indigo-600">
              <FileText className="size-4" />
            </span>
            <span className="flex-1 text-sm font-semibold text-slate-900">{note.title}</span>
            <span className="text-xs text-slate-400">{note.updated}</span>
            <ChevronRight className="size-4 text-slate-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-slate-500" />
          </a>
        ))}
      </div>
    </section>
  )
}