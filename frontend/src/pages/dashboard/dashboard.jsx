import { Plus } from 'lucide-react'
import DashboardSidebar from '../../components/dashboard/DashboardSidebar'
import ActivityPanel from '../../components/dashboard/ActivityPanel'
import CalendarPanel from '../../components/dashboard/CalendarPanel'
import RecentNotes from '../../components/dashboard/RecentNotes'
import TaskList from '../../components/dashboard/TaskList'

export default function DashboardPage({ user, onLogout }) {
  return (
    <main className="min-h-dvh bg-[radial-gradient(ellipse_at_4%_62%,#ffe5c7,transparent_38%),radial-gradient(ellipse_at_96%_27%,#dce1ff,transparent_40%),linear-gradient(#eeece5,#faf9f5)] p-3 text-slate-900 sm:p-5">

      <DashboardSidebar user={user} onLogout={onLogout} />

      <section className="relative min-h-[calc(100dvh-24px)] p-5 sm:min-h-[calc(100dvh-40px)] md:p-8 lg:ml-64">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-sm font-medium text-slate-500">Your workspace</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Welcome back, {user.name}</h1></div>
          <button className="inline-flex h-12 items-center gap-2 rounded-full bg-slate-900 px-6 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(99,102,241,0.6)]">
            <Plus className="size-4" />
            New note
          </button>
        </header>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]"><ActivityPanel /><CalendarPanel /></div>
        <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <RecentNotes />
          <TaskList />
        </div>
      </section>
    </main>
  )
}
