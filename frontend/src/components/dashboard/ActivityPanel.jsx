const notesPoints = '0,125 55,105 110,112 165,85 220,96 275,66 330,92 385,73 440,82'
const tasksPoints = '0,132 55,118 110,98 165,105 220,78 275,90 330,62 385,83 440,70'

export default function ActivityPanel() {
  return (
    <section className="flex flex-col rounded-3xl border border-white/70 bg-white/55 p-6 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">My activity</h2>
          <p className="mt-1 text-xs text-slate-500">Track your notes and tasks over time</p>
        </div>
        <span className="rounded-full bg-white/80 px-3 py-1 text-xs text-slate-500">This week</span>
      </div>

      <div className="mt-5 flex gap-2 text-xs">
        <button className="rounded-full bg-slate-900 px-3 py-1.5 text-white">Overview</button>
        <button className="px-3 text-slate-400">Notes</button>
        <button className="px-3 text-slate-400">Tasks</button>
      </div>

      <svg className="mt-4 min-h-32 w-full flex-1" viewBox="0 0 440 140" preserveAspectRatio="none">
        <path
          d="M0 125 L55 105 L110 112 L165 85 L220 96 L275 66 L330 92 L385 73 L440 82 V140 H0Z"
          fill="#dbeafe"
          opacity=".75"
        />
        <polyline points={notesPoints} fill="none" stroke="#818cf8" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <polyline points={tasksPoints} fill="none" stroke="#34d399" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="flex justify-between text-[10px] text-slate-400">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        <span className="text-indigo-400">●</span> Notes 38&nbsp;&nbsp;
        <span className="text-emerald-500">●</span> Tasks 18
      </p>
    </section>
  )
}