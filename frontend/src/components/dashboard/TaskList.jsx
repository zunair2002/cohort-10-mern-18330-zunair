
import { useState } from "react";

export default function TaskList({ notes, selectedDate, onComplete }) {
  const [completingId, setCompletingId] = useState(null);

  // Check if the note belongs to the selected date
  function isSameDate(date) {
    const noteDate = new Date(date);

    return (
      noteDate.getDate() === selectedDate.getDate() &&
      noteDate.getMonth() === selectedDate.getMonth() &&
      noteDate.getFullYear() === selectedDate.getFullYear()
    );
  }

  // Get tasks for the selected date
  const tasks = notes.filter((note) => {
    return note.status === "To do" && isSameDate(note.createdAt);
  });

  // Count completed notes
  const completed = notes.filter((note) => note.status === "Ready").length;

  // Mark a task as complete
  async function completeTask(note) {
    if (completingId !== null) return;

    setCompletingId(note.id);

    try {
      await onComplete(note);
    } finally {
      setCompletingId(null);
    }
  }

  // Format the created date
  function formatCreated(date) {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/50 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div className="p-5">
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
            Active tasks
          </h2>
        </div>

        <span className="mr-5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
          {completed} / {notes.length} done
        </span>
      </div>

      <table className="w-full table-fixed text-left text-xs">
        <thead className="bg-white/45 text-slate-400">
          <tr>
            <th className="w-[45%] px-5 py-3 font-medium">Note</th>
            <th className="w-[20%] py-3 font-medium">Status</th>
            <th className="w-[25%] py-3 font-medium">Created</th>
            <th className="w-[10%] py-3 pr-5 text-right font-medium">
              Done
            </th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((note) => {
            const isCompleting = completingId === note.id;

            return (
              <tr
                key={note.id}
                className="border-t border-slate-100/90 transition-colors hover:bg-white/70"
              >
                <td className="px-5 py-3">
                  <p
                    className={`truncate text-sm font-semibold ${
                      isCompleting
                        ? "text-slate-400 line-through"
                        : "text-slate-800"
                    }`}
                  >
                    {note.title}
                  </p>
                </td>

                <td className="py-3">
                  <span className="rounded-full bg-indigo-50 px-2 py-1 text-[10px] font-semibold text-indigo-700">
                    To do
                  </span>
                </td>

                <td className="py-3 text-slate-500">
                  {formatCreated(note.createdAt || note.created_at)}
                </td>

                <td className="py-3 pr-5 text-right">
                  <input
                    type="checkbox"
                    checked={isCompleting}
                    onChange={() => completeTask(note)}
                    disabled={completingId !== null}
                    aria-label={`Mark ${note.title} as complete`}
                    className="size-4 cursor-pointer accent-slate-900 disabled:cursor-wait"
                  />
                </td>
              </tr>
            );
          })}

          {tasks.length === 0 && (
            <tr>
              <td
                colSpan="4"
                className="px-5 py-10 text-center text-sm text-slate-400"
              >
                No active tasks for this date.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}
