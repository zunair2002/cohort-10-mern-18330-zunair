
import { useState } from "react";
import { FileText, Heart, Trash2 } from "lucide-react";
import DashboardSidebar from "../../../components/dashboard/DashboardSidebar";
import NotePreview from "../../../components/NotePreview";

const PAGE_SIZE = 8;

const cardColors = [
  "bg-[#F2ECF8]",
  "bg-[#F4F3D5]",
  "bg-[#E6F0E8]",
  "bg-[#EBEBEB]",
];

const badgeColors = {
  "To do": "text-emerald-700",
  Ready: "text-violet-700",
};

function formatUpdated(date) {
  if (!date) return "Just now";
  return new Date(date).toLocaleDateString();
}

export default function FavoritesPage({
  user,
  onLogout,
  notes,
  onToggleFavorite,
}) {
  const [page, setPage] = useState(1);

  // Get all favorite notes
  const favorites = notes.filter((note) => note.isFavorite);

  // Calculate total pages
  const totalPages = Math.max(
    1,
    Math.ceil(favorites.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  // Get notes for the current page
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;

  const visibleFavorites = favorites.slice(startIndex, endIndex);

  return (
    <main className="min-h-dvh bg-[radial-gradient(ellipse_at_4%_62%,#ffe5c7,transparent_38%),radial-gradient(ellipse_at_96%_27%,#dce1ff,transparent_40%),linear-gradient(#eeece5,#faf9f5)] p-3 text-slate-900 sm:p-5">

      <DashboardSidebar user={user} onLogout={onLogout} />

      <section className="min-h-[calc(100dvh-24px)] p-5 sm:min-h-[calc(100dvh-40px)] md:p-8 lg:ml-64">

        <header className="rounded-3xl border border-white/70 bg-white/55 p-6 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl">
          <h1 className="text-3xl font-bold tracking-tight">
            Favorite notes
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Your saved notes and important ideas.
          </p>
        </header>

        <section className="mt-6 rounded-3xl border border-white/80 bg-white p-5 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.12)]">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Your collection
              </p>

              <h2 className="mt-1 text-xl font-bold tracking-tight">
                All favorites
              </h2>
            </div>

            <span className="rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white">
              {favorites.length} saved
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {visibleFavorites.map((note, index) => (
              <FavoriteCard
                key={note.id}
                note={note}
                color={cardColors[(startIndex + index) % cardColors.length]}
                onRemove={() => onToggleFavorite(note)}
              />
            ))}

            {visibleFavorites.length === 0 && (
              <p className="col-span-full rounded-2xl border border-dashed border-slate-200 py-16 text-center text-sm text-slate-400">
                No favorite notes yet.
              </p>
            )}

          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <div className="flex gap-2">

              <button
                type="button"
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                type="button"
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>

            </div>
          </div>

        </section>
      </section>
    </main>
  );
}

function FavoriteCard({ note, color, onRemove }) {
  const statusColor = badgeColors[note.status] || badgeColors["To do"];

  return (
    <article
      className={`flex h-44 flex-col rounded-2xl p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${color}`}
    >

      <div className="flex items-center justify-between">

        <span
          className={`rounded-full bg-white/80 px-2 py-0.5 text-[9px] font-semibold ${statusColor}`}
        >
          {note.status}
        </span>

        <div className="flex items-center gap-0.5">

          <Heart
            className="size-3.5 text-grey-400"
            aria-label="Favorite note"
          />

          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${note.title} from favorites`}
            className="grid size-6 place-items-center rounded-full text-rose-500 hover:bg-white/70"
          >
            <Trash2 className="size-3.5" />
          </button>

        </div>
      </div>

      <h3 className="mt-3 line-clamp-1 text-sm font-bold text-slate-800">
        {note.title}
      </h3>

      <NotePreview value={note.text} />

      <div className="mt-2 flex items-center justify-between border-t border-black/5 pt-2 text-[9px] font-medium text-slate-400">

        <span className="flex items-center gap-1">
          <FileText className="size-2.5" />
          Note
        </span>

        <span>{formatUpdated(note.updatedAt)}</span>

      </div>
    </article>
  );
}
