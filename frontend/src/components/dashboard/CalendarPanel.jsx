import { useState } from 'react'
import { DayPicker } from 'react-day-picker'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const today = new Date()

const noteDates = [0, 1, 3, 4, 7, 9, 12].map(
  (n) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - n)
)

const navButton =
  'grid size-9 place-items-center rounded-full bg-white/80 text-slate-700 transition-colors hover:bg-white'

const classNames = {
  months: 'relative',
  nav: 'absolute top-0 right-0 flex gap-2',
  button_previous: navButton,
  button_next: navButton,
  month_caption: 'flex h-9 items-center',
  caption_label: 'text-sm font-semibold text-slate-600',
  month_grid: 'mt-4 w-full table-fixed border-collapse',
  weekday: 'pb-2 text-center text-xs font-medium text-slate-400',
  day: 'relative p-0.5 text-center',
  day_button:
    'mx-auto grid size-10 place-items-center rounded-xl text-sm font-medium text-slate-700 transition-colors hover:bg-white/80',
  selected: '[&>button]:bg-slate-900 [&>button]:text-white [&>button]:hover:bg-slate-900',
  today: '[&>button]:ring-1 [&>button]:ring-indigo-300',
  outside: '[&>button]:text-slate-300',
}

const modifiersClassNames = {
  hasNote:
    "after:absolute after:bottom-1.5 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-indigo-400 after:content-['']",
}

const Chevron = ({ orientation }) =>
  orientation === 'left' ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />

export default function CalendarPanel() {
  const [selected, setSelected] = useState(today)
  const [month, setMonth] = useState(today)

  return (
    <section className="rounded-3xl border border-white/70 bg-white/55 p-6 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl">
      <h2 className="text-xl font-bold tracking-tight text-slate-900">Calendar</h2>

      <DayPicker
        mode="single"
        required
        selected={selected}
        onSelect={setSelected}
        month={month}
        onMonthChange={setMonth}
        onDayClick={(day) => setMonth(day)}
        weekStartsOn={1}
        showOutsideDays
        modifiers={{ hasNote: noteDates }}
        modifiersClassNames={modifiersClassNames}
        classNames={classNames}
        components={{ Chevron }}
        className="mt-4"
      />

      <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
        <span className="size-1.5 rounded-full bg-indigo-400" />
        Days you wrote a note
      </p>
    </section>
  )
}
