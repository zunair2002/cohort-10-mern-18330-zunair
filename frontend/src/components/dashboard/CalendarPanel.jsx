import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CalendarPanel({ selectedDate, onDateSelect }) {
  const [month, setMonth] = useState(new Date());

  // Show dots on days when notes were written
  const noteDates = [0, 1, 3, 4, 7, 9, 12].map((days) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - days);
    return date;
  });

  return (
    <section className="rounded-3xl border border-white/70 bg-white/55 p-6 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl">
      <h2 className="text-xl font-bold text-slate-900">Calendar</h2>

      <DayPicker
        className="mt-4"
        mode="single"
        required
        selected={selectedDate}
        onSelect={onDateSelect}
        month={month}
        onMonthChange={setMonth}
        weekStartsOn={1}
        showOutsideDays
        modifiers={{ hasNote: noteDates }}
        modifiersClassNames={{
          hasNote:
            "after:absolute after:bottom-1.5 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-indigo-400 after:content-['']",
        }}
        classNames={{
          months: "relative",
          nav: "absolute top-0 right-0 flex gap-2",
          button_previous:
            "grid size-9 place-items-center rounded-full bg-white/80 text-slate-700 hover:bg-white",
          button_next:
            "grid size-9 place-items-center rounded-full bg-white/80 text-slate-700 hover:bg-white",
          month_caption: "flex h-9 items-center",
          caption_label: "text-sm font-semibold text-slate-600",
          month_grid: "mt-4 w-full table-fixed border-collapse",
          weekday: "pb-2 text-center text-xs font-medium text-slate-400",
          day: "relative p-0.5 text-center",
          day_button:
            "mx-auto grid size-10 place-items-center rounded-xl text-sm font-medium text-slate-700 hover:bg-white/80",
          selected: "[&>button]:bg-slate-900 [&>button]:text-white",
          today: "[&>button]:ring-1 [&>button]:ring-indigo-300",
          outside: "[&>button]:text-slate-300",
        }}
        components={{
          Chevron: ({ orientation }) =>
            orientation === "left" ? (
              <ChevronLeft className="size-4" />
            ) : (
              <ChevronRight className="size-4" />
            ),
        }}
      />

      <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
        <span className="size-1.5 rounded-full bg-indigo-400" />
        Days you wrote a note
      </p>
    </section>
  );
}
