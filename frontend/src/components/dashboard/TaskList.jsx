import { useState } from 'react'
import { Check } from 'lucide-react'

const tasks = ['Review meeting notes', 'Plan next week', 'Organize project ideas']

export default function TaskList() {
  const [done, setDone] = useState([])

  const toggle = (task) => {
    setDone((current) =>
      current.includes(task) ? current.filter((t) => t !== task) : [...current, task]
    )
  }

  return (
    <section className="rounded-3xl border border-white/70 bg-white/50 p-5 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold tracking-tight text-slate-900">Today’s tasks</h2>
        <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-slate-600">
          {done.length}/{tasks.length} done
        </span>
      </div>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/70">
        <div
          className="h-full rounded-full bg-linear-to-r from-indigo-400 to-violet-500 transition-all duration-500"
          style={{ width: `${(done.length / tasks.length) * 100}%` }}
        />
      </div>

      <div className="mt-4 space-y-2">
        {tasks.map((task) => {
          const isDone = done.includes(task)
          return (
            <label
              key={task}
              className="flex cursor-pointer items-center gap-3 rounded-2xl bg-white/60 p-3 text-sm font-medium transition-colors hover:bg-white/90"
            >
              <input type="checkbox" checked={isDone} onChange={() => toggle(task)} className="peer sr-only" />
              <span className={`grid size-5 shrink-0 place-items-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 ${isDone ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white'}`}>
                {isDone && <Check className="size-3.5" />}
              </span>
              <span className={isDone ? 'text-slate-400 line-through' : 'text-slate-900'}>{task}</span>
            </label>
          )
        })}
      </div>
    </section>
  )
}