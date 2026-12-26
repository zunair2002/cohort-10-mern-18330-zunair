import { ChevronRight } from 'lucide-react'
import { notePlainText } from '../noteText'


function formatUpdated(date) {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
}

export default function RecentNotes({ notes }) {
  const recentNotes = [...notes]
    .sort((a, b) => {
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    })
    .slice(0, 3);


  return (
    <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/50 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div className="p-5"><h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">Recent notes</h2></div>
        <a href="#notes" className="mr-5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">{recentNotes.length} notes</a>
      </div>

      <table className="w-full table-fixed text-left text-xs">
        <thead className="bg-white/45 text-slate-400"><tr><th className="w-[45%] px-5 py-3 font-medium">Note</th><th className="w-[20%] py-3 font-medium">Status</th><th className="w-[25%] py-3 font-medium">Updated</th><th className="w-[10%] py-3 pr-5 text-right font-medium">View</th></tr></thead>
        <tbody>{recentNotes.map((note) => <tr key={note.id} className="border-t border-slate-100/90 transition-colors hover:bg-white/70"><td className="px-5 py-3"><p className="truncate text-sm font-semibold text-slate-800">{note.title}</p><p className="mt-0.5 truncate text-xs text-slate-400">{notePlainText(note.text)}</p></td><td className="py-3"><span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${note.status === 'Ready' ? 'bg-emerald-50 text-emerald-700' : 'bg-indigo-50 text-indigo-700'}`}>{note.status}</span></td><td className="py-3 text-slate-500">{formatUpdated(note.updatedAt)}</td><td className="py-3 pr-5 text-right"><a href="#notes" aria-label={`View ${note.title}`} className="inline-grid size-7 place-items-center rounded-lg text-slate-400 transition hover:bg-white hover:text-slate-900"><ChevronRight className="size-4" /></a></td></tr>)}{!recentNotes.length && <tr><td colSpan="4" className="px-5 py-10 text-center text-sm text-slate-400">No notes yet.</td></tr>}</tbody>
      </table>
    </section>
  )
}
