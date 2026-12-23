function dayKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export default function ActivityPanel({ notes }) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    return date;
  });
  const activity = days.map((date) => {
    const key = dayKey(date);
    return {
      label: date.toLocaleDateString(undefined, { weekday: "short" }),
      total: notes.filter(
        (note) => note.createdAt && dayKey(new Date(note.createdAt)) === key,
      ).length,
      completed: notes.filter(
        (note) =>
          note.status === "Ready" &&
          note.updatedAt &&
          dayKey(new Date(note.updatedAt)) === key,
      ).length,
    };
  });
  const maxValue = Math.max(
    1,
    ...activity.flatMap((day) => [day.total, day.completed]),
  );

  // Y-axis: 4 equal steps with whole numbers
  const step = Math.max(1, Math.ceil(maxValue / 4));
  const axisMax = step * 4;
  const ticks = [0, 1, 2, 3, 4].map((i) => i * step);

  // Chart layout (full width)
  const width = 420;
  const left = 0;
  const right = width;
  const baseline = 150;
  const chartHeight = 130;
  const groupWidth = (right - left) / 7;
  const barWidth = 18;
  const barGap = 4;

  return (
    <section className="flex flex-col rounded-3xl border border-white/70 bg-white/55 p-6 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            My activity
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Your note history for the last 7 days
          </p>
        </div>
        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs text-white">
          This week
        </span>
      </div>

      {/* Legend on top */}
      <div className="mt-5 flex items-center gap-5 text-xs text-slate-600">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-indigo-400" />
          Notes created
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-emerald-400" />
          Completed
        </span>
      </div>

      <svg
        className="mt-3 h-56 w-full"
        viewBox={`0 0 ${width} 190`}
        preserveAspectRatio="none"
        role="img"
        aria-label="Notes created and completed over the last seven days"
      >
        {/* Full-width grid lines */}
        {ticks.map((tick) => {
          const y = baseline - (tick / axisMax) * chartHeight;
          return (
            <g key={tick}>
              <line
                x1={left}
                x2={right}
                y1={y}
                y2={y}
                stroke="#E4E4E4"
                strokeDasharray="4 5"
              />
              <text x="2" y={y - 4} fill="#64748b" fontSize="8">
                {tick}
              </text>
            </g>
          );
        })}

        {/* Grouped bars + day labels */}
        {activity.map((day, index) => {
          const groupStart = left + index * groupWidth;
          const groupCenter = groupStart + groupWidth / 2;
          const x1 = groupCenter - barWidth - barGap / 2;
          const x2 = groupCenter + barGap / 2;
          const totalHeight = (day.total / axisMax) * chartHeight;
          const completedHeight = (day.completed / axisMax) * chartHeight;
          return (
            <g key={day.label}>
              <rect
                x={x1 + 5}
                y={baseline - totalHeight}
                width={barWidth}
                height={totalHeight}
                rx="2"
                fill="#818cf8"
              />
              <rect
                x={x2 + 5}
                y={baseline - completedHeight}
                width={barWidth}
                height={completedHeight}
                rx="2"
                fill="#34d399"
              />
              <text
                x={groupCenter}
                y={baseline + 14}
                textAnchor="start"
                fill="#64748b"
                fontSize="8"
              >
                {day.label}
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}
