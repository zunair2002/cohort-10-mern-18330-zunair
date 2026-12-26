function getDateKey(date) {
  return new Date(date).toDateString();
}

function getLast7Days() {
  const days = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push(date);
  }

  return days;
}

export default function ActivityPanel({ notes }) {
  const chartData = getLast7Days().map((date) => {
    const dateKey = getDateKey(date);

    const createdNotes = notes.filter(
      (note) => note.createdAt && getDateKey(note.createdAt) === dateKey
    );

    const completedNotes = notes.filter(
      (note) =>
        note.status === "Ready" &&
        note.updatedAt &&
        getDateKey(note.updatedAt) === dateKey
    );

    return {
      day: date.toLocaleDateString(undefined, { weekday: "short" }),
      created: createdNotes.length,
      completed: completedNotes.length,
    };
  });

  // find the highest value so bars fit inside the chart
  let highest = 1;
  chartData.forEach((item) => {
    highest = Math.max(highest, item.created, item.completed);
  });

  const step = Math.ceil(highest / 4);
  const yMax = step * 4;
  const yLabels = [0, step, step * 2, step * 3, yMax];

  const chartWidth = 420;
  const chartHeight = 130;
  const bottom = 150;
  const columnWidth = chartWidth / 7;
  const barWidth = 18;

  const getBarHeight = (value) => (value / yMax) * chartHeight;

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
        viewBox={`0 0 ${chartWidth} 190`}
        preserveAspectRatio="none"
        role="img"
        aria-label="Notes created and completed over the last seven days"
      >
        {/* grid lines */}
        {yLabels.map((label) => {
          const y = bottom - getBarHeight(label);

          return (
            <g key={label}>
              <line
                x1="0"
                x2={chartWidth}
                y1={y}
                y2={y}
                stroke="#E4E4E4"
                strokeDasharray="4 5"
              />
              <text x="2" y={y - 4} fill="#64748b" fontSize="8">
                {label}
              </text>
            </g>
          );
        })}

        {/* bars */}
        {chartData.map((item, index) => {
          const center = index * columnWidth + columnWidth / 2;
          const createdHeight = getBarHeight(item.created);
          const completedHeight = getBarHeight(item.completed);

          return (
            <g key={item.day}>
              <rect
                x={center - 15}
                y={bottom - createdHeight}
                width={barWidth}
                height={createdHeight}
                rx="2"
                fill="#818cf8"
              />
              <rect
                x={center + 7}
                y={bottom - completedHeight}
                width={barWidth}
                height={completedHeight}
                rx="2"
                fill="#34d399"
              />
              <text x={center} y={bottom + 14} fill="#64748b" fontSize="8">
                {item.day}
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}