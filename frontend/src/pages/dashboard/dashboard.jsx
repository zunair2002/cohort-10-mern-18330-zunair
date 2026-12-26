
import { useState } from 'react'
import { CheckCircle2, FileText } from 'lucide-react'

import DashboardSidebar from '../../components/dashboard/DashboardSidebar'
import ActivityPanel from '../../components/dashboard/ActivityPanel'
import CalendarPanel from '../../components/dashboard/CalendarPanel'
import RecentNotes from '../../components/dashboard/RecentNotes'
import TaskList from '../../components/dashboard/TaskList'

export default function DashboardPage({
  user,
  onLogout,
  notes,
  onCompleteNote
}) {
  // Store the currently selected date
  const [selectedDate, setSelectedDate] = useState(new Date())

  // Count all notes with Ready status
  const completedNotes = notes.filter((note) => {
    return note.status === 'Ready'
  }).length

  // Get today's date in a readable format
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <main className="min-h-dvh bg-[radial-gradient(ellipse_at_4%_62%,#ffe5c7,transparent_38%),radial-gradient(ellipse_at_96%_27%,#dce1ff,transparent_40%),linear-gradient(#eeece5,#faf9f5)] p-3 text-slate-900 sm:p-5">

      <DashboardSidebar
        user={user}
        onLogout={onLogout}
      />

      <section className="relative min-h-[calc(100dvh-24px)] p-5 sm:min-h-[calc(100dvh-40px)] md:p-8 lg:ml-64">

        <header className="mb-8 flex flex-wrap items-center justify-between gap-5 rounded-[26px] border border-white/70 bg-white/65 px-7 py-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-xl">

          <div className="shrink-0">
            <h1 className="text-[21px] font-bold tracking-tight text-slate-900">
              Hello, {user.name}
            </h1>

            <p className="mt-1 text-xs font-medium text-slate-500">
              Today is {today}
            </p>
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">

            {/* Total Notes */}
            <div className="hidden items-center gap-2 rounded-xl bg-white/70 px-3 py-2 text-xs sm:flex">
              <FileText className="size-4 text-indigo-500" />

              <span className="font-bold text-slate-900">
                {notes.length}
              </span>

              <span className="text-slate-500">
                notes
              </span>
            </div>

            <div className="hidden items-center gap-2 rounded-xl bg-emerald-50/80 px-3 py-2 text-xs sm:flex">
              <CheckCircle2 className="size-4 text-emerald-500" />

              <span className="font-bold text-slate-900">
                {completedNotes}/{notes.length}
              </span>

              <span className="text-slate-500">
                done
              </span>
            </div>

            <a
              href="#notes"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_18px_-8px_rgba(15,23,42,0.6)] transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              <span className="hidden sm:inline">
                Let's start
              </span>
            </a>

          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <ActivityPanel notes={notes} />

          <CalendarPanel
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
          />
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <RecentNotes notes={notes} />

          <TaskList
            notes={notes}
            selectedDate={selectedDate}
            onComplete={onCompleteNote}
          />
        </div>

      </section>
    </main>
  )
}
