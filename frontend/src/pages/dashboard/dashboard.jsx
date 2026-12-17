
import { useState } from 'react'
import { Search, Bell } from 'lucide-react'
import DashboardSidebar from '../../components/dashboard/DashboardSidebar'
import ActivityPanel from '../../components/dashboard/ActivityPanel'
import CalendarPanel from '../../components/dashboard/CalendarPanel'
import RecentNotes from '../../components/dashboard/RecentNotes'
import TaskList from '../../components/dashboard/TaskList'

export default function DashboardPage({ user, onLogout, notes, onCompleteNote }) {
  const [selectedDate, setSelectedDate] = useState(new Date())
  return (
    <main className="min-h-dvh bg-[radial-gradient(ellipse_at_4%_62%,#ffe5c7,transparent_38%),radial-gradient(ellipse_at_96%_27%,#dce1ff,transparent_40%),linear-gradient(#eeece5,#faf9f5)] p-3 text-slate-900 sm:p-5">

      <DashboardSidebar user={user} onLogout={onLogout} />

      <section className="relative min-h-[calc(100dvh-24px)] p-5 sm:min-h-[calc(100dvh-40px)] md:p-8 lg:ml-64">

        {/* Top Header */}
        
{/* Top Header */}
<header className="mb-8 flex flex-wrap items-center gap-5">

  {/* Greeting */}
  <div className="shrink-0">
    <h1 className="text-[21px] font-bold tracking-tight text-slate-900">
      Hello, {user.name}
    </h1>

    <p className="mt-1 text-xs font-medium text-slate-500">
      Today is {new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })}
    </p>
  </div>

  {/* Search Bar */}
  <label className="group ml-0 sm:ml-4 flex h-11 min-w-[180px] flex-1 items-center gap-3 rounded-xl bg-white/75 px-4 text-slate-500 shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-200 hover:bg-white hover:shadow-[0_4px_14px_rgba(0,0,0,0.06)] focus-within:bg-white focus-within:shadow-[0_0_0_2px_rgba(15,23,42,0.07),0_4px_14px_rgba(0,0,0,0.06)]">

    <Search className="size-4 shrink-0 text-slate-500 transition-colors group-focus-within:text-slate-950" />

    <input
      className="min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
      placeholder="Search..."
    />

    <kbd className="hidden rounded-md bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-400 sm:block">
      ⌘ K
    </kbd>
  </label>

  {/* Notifications */}
  <button className="relative grid size-11 shrink-0 place-items-center rounded-xl text-slate-600 transition-all hover:bg-white hover:text-slate-950 hover:shadow-sm">
    <Bell className="size-5" />
    <span className="absolute right-2 top-2 grid size-4 place-items-center rounded-full bg-slate-900 text-[9px] font-bold text-white ring-2 ring-white">
      1
    </span>
  </button>

</header>


        {/* Dashboard Content */}
        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <ActivityPanel notes={notes} />
          <CalendarPanel selectedDate={selectedDate} onDateSelect={setSelectedDate} />
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <RecentNotes notes={notes} />
          <TaskList notes={notes} selectedDate={selectedDate} onComplete={onCompleteNote} />
        </div>

      </section>
    </main>
  )
}
