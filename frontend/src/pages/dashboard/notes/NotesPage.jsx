
import { useEffect, useRef, useState } from "react";
import {
  FileText,
  MoreHorizontal,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";

import DashboardSidebar from "../../../components/dashboard/DashboardSidebar";
import RichTextNote, { RichTextView } from "../../../components/RichTextNote";
import { notePlainText } from "../../../components/noteText";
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

// Show the date when a note was updated
function formatUpdated(date) {
  if (!date) return "Just now";

  return new Date(date).toLocaleDateString();
}

export default function NotesPage({
  user,
  onLogout,
  notes,
  onSaveNote,
  onDeleteNote,
  onToggleFavorite,
}) {
  const [modal, setModal] = useState(null);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Search notes after the user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchTerm(searchInput.trim().toLowerCase());
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Find notes that match the search
  const filteredNotes = notes.filter((note) => {
    return (
      !searchTerm ||
      note.title.toLowerCase().startsWith(searchTerm)
    );
  });

  // Calculate pages
  const totalPages = Math.max(
    1,
    Math.ceil(filteredNotes.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;

  const visibleNotes = filteredNotes.slice(startIndex, endIndex);

  // Open the note modal
  function openModal(data) {
    setModal({
      ...data,
      returnFocus: document.activeElement,
    });
  }

  // Close the modal and return focus to the previous element
  function closeModal() {
    const previousElement = modal?.returnFocus;

    setModal(null);

    requestAnimationFrame(() => {
      previousElement?.focus();
    });
  }

  // Add a new note
  function addNote() {
    openModal({
      creating: true,
      note: {
        title: "",
        text: "",
        status: "To do",
      },
    });
  }

  // Save or delete a note
  async function runAction(action, note) {
    try {
      setError("");
      await action(note);
      closeModal();
    } catch (err) {
      setError(err.message);
    }
  }

  // Count notes by status
  function countByStatus(status) {
    return notes.filter((note) => note.status === status).length;
  }

  return (
    <main className="min-h-dvh bg-[radial-gradient(ellipse_at_4%_62%,#ffe5c7,transparent_38%),radial-gradient(ellipse_at_96%_27%,#dce1ff,transparent_40%),linear-gradient(#eeece5,#faf9f5)] p-3 text-slate-900 sm:p-5">

      <DashboardSidebar user={user} onLogout={onLogout} />

      <section className="min-h-[calc(100dvh-24px)] p-5 sm:min-h-[calc(100dvh-40px)] md:p-8 lg:ml-64">

        {/* Page header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/70 bg-white/55 p-6 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl">

          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              My notes
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Create, organize, and revisit your important ideas.
            </p>
          </div>

          <button
            onClick={addNote}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-2 text-xs font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <Plus className="size-3.5" />
            Add note
          </button>

        </header>

        {/* Notes section */}
        <div className="rounded-3xl border border-white/80 bg-white p-5 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.12)]">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Your collection
              </p>

              <h2 className="mt-1 text-xl font-bold tracking-tight">
                All notes
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 text-xs font-semibold">

              {/* Search input */}
              <label className="flex h-9 w-48 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-slate-400 transition focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-slate-100">

                <Search className="size-3.5 shrink-0" />

                <input
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  aria-label="Search notes by title"
                  placeholder="Search by title..."
                  className="min-w-0 flex-1 bg-transparent text-xs font-medium text-slate-700 outline-none placeholder:font-normal placeholder:text-slate-400"
                />

              </label>

              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-700">
                {countByStatus("To do")} To do
              </span>

              <span className="rounded-full bg-violet-50 px-3 py-1.5 text-violet-700">
                {countByStatus("Ready")} Ready
              </span>

            </div>
          </div>

          {/* Show notes */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {visibleNotes.map((note, index) => (
              <NoteCard
                key={note.id}
                note={note}
                color={cardColors[(startIndex + index) % cardColors.length]}
                onFavorite={() => onToggleFavorite(note)}
                onOpen={() => openModal({ note })}
              />
            ))}

            {visibleNotes.length === 0 && (
              <p className="col-span-full rounded-2xl border border-dashed border-slate-200 py-16 text-center text-sm text-slate-400">
                {searchTerm
                  ? "No notes match your search."
                  : "No notes on this page yet."}
              </p>
            )}

          </div>

          {/* Pagination buttons */}
          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <div className="flex gap-2">

              <button
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>

            </div>
          </div>

        </div>
      </section>

      {/* Note popup */}
      {modal && (
        <NoteModal
          note={modal.note}
          startEditing={modal.creating}
          error={error}
          onSave={(note) => runAction(onSaveNote, note)}
          onDelete={(note) => runAction(onDeleteNote, note)}
          onClose={closeModal}
        />
      )}

    </main>
  );
}


// Single note card
function NoteCard({ note, color, onFavorite, onOpen }) {
  let favoriteLabel = `Add ${note.title} to favorites`;

  if (note.isFavorite) {
    favoriteLabel = `Remove ${note.title} from favorites`;
  }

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

          {/* Favorite button */}
          <button
            onClick={onFavorite}
            aria-label={favoriteLabel}
            className="grid size-6 place-items-center rounded-full text-amber-500 hover:bg-white/70"
          >
            <Star
              className={`size-3.5 ${note.isFavorite ? "fill-current" : ""}`}
            />
          </button>

          {/* Open note button */}
          <button
            onClick={onOpen}
            aria-label={`Open options for ${note.title}`}
            className="grid size-6 place-items-center rounded-full text-slate-400 hover:bg-white/70 hover:text-slate-900"
          >
            <MoreHorizontal className="size-3.5" />
          </button>

        </div>
      </div>

      <h4 className="mt-3 line-clamp-1 text-sm font-bold text-slate-800">
        {note.title}
      </h4>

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


// Note popup for adding, editing and viewing notes
function NoteModal({ note, startEditing, onSave, onDelete, onClose, error }) {
  const [draft, setDraft] = useState(note);
  const [editing, setEditing] = useState(startEditing);
  const [titleError, setTitleError] = useState("");

  const dialog = useRef(null);

  // Keep keyboard focus inside the popup
  useEffect(() => {
    const popup = dialog.current;

    function getButtonsAndInputs() {
      const items = popup.querySelectorAll(
        'button, input, textarea, [contenteditable="true"]'
      );

      return Array.from(items).filter((item) => !item.disabled);
    }

    getButtonsAndInputs()[0]?.focus();

    function handleTab(event) {
      if (event.key !== "Tab") return;

      const items = getButtonsAndInputs();
      const firstItem = items[0];
      const lastItem = items[items.length - 1];

      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      }

      if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    }

    popup.addEventListener("keydown", handleTab);

    return () => {
      popup.removeEventListener("keydown", handleTab);
    };
  }, []);

  // Update note information
  function updateNote(key, value) {
    setDraft({
      ...draft,
      [key]: value,
    });
  }

  // Save note after checking its title
  function saveNote() {
    if (!draft.title.trim()) {
      setTitleError("Title is required.");
      return;
    }

    if (notePlainText(draft.text).trim()) {
      onSave({
        ...draft,
        title: draft.title.trim(),
      });
    }
  }

  return (
    <div
      ref={dialog}
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/35 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Note details"
    >

      <div className="w-full max-w-lg rounded-3xl bg-white p-6 text-slate-900 shadow-2xl">

        {/* Popup header */}
        <div className="flex items-center justify-between">

          <p className="text-sm font-semibold text-slate-500">
            {editing ? "Edit note" : "Note details"}
          </p>

          <button
            onClick={onClose}
            aria-label="Close note dialog"
            className="grid size-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            <X className="size-5" />
          </button>

        </div>

        {/* Edit note form */}
        {editing ? (
          <div className="mt-5 grid gap-4">

            <div>
              <input
                value={draft.title}
                onChange={(event) => {
                  updateNote("title", event.target.value);
                  setTitleError("");
                }}
                placeholder="Note title"
                aria-label="Note title"
                aria-required="true"
                aria-invalid={Boolean(titleError)}
                aria-describedby={
                  titleError ? "note-title-error" : undefined
                }
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-lg font-bold outline-none focus:border-slate-500"
              />

              {titleError && (
                <p
                  id="note-title-error"
                  role="alert"
                  className="mt-1 text-sm text-rose-600"
                >
                  {titleError}
                </p>
              )}
            </div>

            <RichTextNote
              value={draft.text}
              onChange={(value) => updateNote("text", value)}
            />

          </div>
        ) : (

          /* View note details */
          <div className="mt-5">

            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
              {draft.status}
            </span>

            <h2 className="mt-4 text-2xl font-bold">
              {draft.title}
            </h2>

            <div className="mt-3 leading-7 text-slate-600">
              <RichTextView value={draft.text} />
            </div>

            <p className="mt-6 text-xs text-slate-400">
              Updated {formatUpdated(draft.updatedAt)}
            </p>

          </div>
        )}

        {/* Show error */}
        {error && (
          <p role="alert" className="mt-4 text-sm text-rose-600">
            {error}
          </p>
        )}

        {/* Popup buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">

          {!startEditing && (
            <button
              onClick={() => onDelete(draft)}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
            >
              <Trash2 className="size-4" />
              Delete
            </button>
          )}

          <div className="ml-auto flex gap-2">

            <button
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>

            {editing ? (
              <button
                onClick={saveNote}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
              >
                Save note
              </button>
            ) : (
              <button
                onClick={() => setEditing(true)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
              >
                Edit note
              </button>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
