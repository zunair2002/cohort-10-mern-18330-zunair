import { useEffect, useRef, useState } from 'react'
import { FileText, MoreHorizontal, Plus, Trash2, X } from 'lucide-react'
import DashboardSidebar from '../../../components/dashboard/DashboardSidebar'

const statuses = [
  { key: 'To do', color: 'bg-amber-100', dot: 'bg-amber-400' },
  { key: 'Ready', color: 'bg-emerald-100', dot: 'bg-emerald-400' },
]

export default function NotesPage({ user, onLogout, notes, onSaveNote, onDeleteNote }) {
  const [modal, setModal] = useState(null)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 3
  const totalPages = Math.max(1, Math.ceil(notes.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const visibleNotes = notes.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const openModal = (nextModal) => setModal({ ...nextModal, returnFocus: document.activeElement })
  const closeModal = () => {
    const returnFocus = modal?.returnFocus
    setModal(null)
    requestAnimationFrame(() => returnFocus?.focus())
  }

  const save = async (note) => {
    try {
      setError('')
      await onSaveNote(note)
      closeModal()
    } catch (err) {
      setError(err.message)
    }
  }

  const remove = async (note) => {
    try {
      setError('')
      await onDeleteNote(note)
      closeModal()
    } catch (err) {
      setError(err.message)
    }
  }

  const addNote = () =>
    openModal({
      creating: true,
      note: { title: '', text: '', status: 'To do' },
    })

  return (
    <main className="min-h-dvh bg-[radial-gradient(ellipse_at_4%_62%,#ffe5c7,transparent_38%),radial-gradient(ellipse_at_96%_27%,#dce1ff,transparent_40%),linear-gradient(#eeece5,#faf9f5)] p-3 text-slate-900 sm:p-5">
      <DashboardSidebar user={user} onLogout={onLogout} />
      <section className="min-h-[calc(100dvh-24px)] p-5 sm:min-h-[calc(100dvh-40px)] md:p-8 lg:ml-64">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">Your workspace</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">My Notes</h1>
          </div>
          <button
            onClick={addNote}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(99,102,241,0.6)]"
          >
            <Plus className="size-4" />
            Add note
          </button>
        </header>

        <div className="rounded-3xl border border-white/70 bg-white/50 p-5 shadow-[0_8px_32px_-12px_rgba(99,102,241,0.2)] backdrop-blur-xl">
          <div className="mb-5 flex items-center gap-3">
            <h2 className="text-lg font-bold">Publications</h2>
            <span className="rounded-full bg-white/70 px-3 py-1 text-xs text-slate-500">Board</span>
          </div>

          <div className="grid gap-6 xl:grid-cols-4">
            {statuses.map((status) => {
              const items = visibleNotes.filter((n) => n.status === status.key)
              const totalItems = notes.filter((n) => n.status === status.key).length
              return (
                <div key={status.key}>
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <span className={`size-2.5 rounded-full ${status.dot}`} />
                      <h3 className="font-semibold">{status.key}</h3>
                    </div>
                    <span className="text-xs text-slate-400">{totalItems}</span>
                  </div>

                  <div className="mt-3 space-y-3">
                    {items.map((note) => (
                      <article
                        key={note.id}
                        className={`${status.color} rounded-2xl p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-white/60 px-2 py-0.5 text-[10px] font-medium">{note.status}</span>
                          <button
                            onClick={() => openModal({ note })}
                            aria-label={`Open options for ${note.title}`}
                            className="grid size-7 place-items-center rounded-full text-slate-500 transition-colors hover:bg-white/70 hover:text-slate-900"
                          >
                            <MoreHorizontal className="size-4" />
                          </button>
                        </div>
                        <h4 className="mt-3 text-sm font-bold">{note.title}</h4>
                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-600">{note.text}</p>
                        <div className="mt-4 flex items-center justify-between text-[10px] text-slate-500">
                          <span className="flex items-center gap-1">
                            <FileText className="size-3" />
                            Note
                          </span>
                          <span>{formatUpdated(note.updatedAt)}</span>
                        </div>
                      </article>
                    ))}

                    {items.length === 0 && (
                      <p className="rounded-2xl border border-dashed border-white/90 p-4 text-center text-xs text-slate-400">
                        No notes here yet
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-white/70 pt-4 text-xs text-slate-500">
            <span>Page {currentPage} of {totalPages}</span>
            <div className="flex gap-2">
              <button type="button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={currentPage === 1} className="rounded-lg border border-slate-200 bg-white/70 px-3 py-1.5 font-medium disabled:cursor-not-allowed disabled:opacity-40">Previous</button>
              <button type="button" onClick={() => setPage((value) => Math.min(totalPages, value + 1))} disabled={currentPage === totalPages} className="rounded-lg border border-slate-200 bg-white/70 px-3 py-1.5 font-medium disabled:cursor-not-allowed disabled:opacity-40">Next</button>
            </div>
          </div>
        </div>
      </section>

      {modal && (
        <NoteModal
          note={modal.note}
          startEditing={modal.creating}
          onSave={save}
          onDelete={remove}
          error={error}
          onClose={closeModal}
        />
      )}
    </main>
  )
}

function formatUpdated(updatedAt) {
  return updatedAt ? new Date(updatedAt).toLocaleDateString() : 'Just now'
}

function NoteModal({ note, startEditing, onSave, onDelete, onClose, error }) {
  const [draft, setDraft] = useState(note)
  const [editing, setEditing] = useState(startEditing)
  const dialog = useRef(null)

  useEffect(() => {
    const element = dialog.current
    const focusable = () => [...element.querySelectorAll('button, input, textarea, select, [href]')]
      .filter((item) => !item.disabled)
    focusable()[0]?.focus()

    const trapFocus = (event) => {
      if (event.key !== 'Tab') return
      const items = focusable()
      const first = items[0]
      const last = items.at(-1)
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    element.addEventListener('keydown', trapFocus)
    return () => element.removeEventListener('keydown', trapFocus)
  }, [])

  const update = (key, value) => setDraft((current) => ({ ...current, [key]: value }))

  return <div ref={dialog} className="fixed inset-0 z-50 grid place-items-center bg-slate-950/35 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Note details">
    <div className="w-full max-w-lg rounded-3xl bg-white p-6 text-slate-900 shadow-[0_28px_70px_-24px_rgba(15,23,42,0.45)]">
      <div className="flex items-center justify-between"><p className="text-sm font-semibold text-slate-500">{editing ? 'Edit note' : 'Note details'}</p><button onClick={onClose} aria-label="Close note dialog" className="grid size-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100"><X className="size-5" /></button></div>
      {editing ? <div className="mt-5 grid gap-4"><input value={draft.title} onChange={(event) => update('title', event.target.value)} placeholder="Note title" className="rounded-xl border border-slate-200 px-4 py-3 text-lg font-bold outline-none focus:border-slate-500" /><textarea value={draft.text} onChange={(event) => update('text', event.target.value)} placeholder="Write your note..." rows="6" className="resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-500" /></div> : <div className="mt-5"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{draft.status}</span><h2 className="mt-4 text-2xl font-bold">{draft.title}</h2><p className="mt-3 whitespace-pre-wrap leading-7 text-slate-600">{draft.text}</p><p className="mt-6 text-xs text-slate-400">Updated {formatUpdated(draft.updatedAt)}</p></div>}
      {error && <p role="alert" className="mt-4 text-sm text-rose-600">{error}</p>}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">{!startEditing && <button onClick={() => onDelete(draft)} className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"><Trash2 className="size-4" />Delete</button>}<div className="ml-auto flex gap-2"><button onClick={onClose} className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>{editing ? <button onClick={() => draft.title.trim() && onSave({ ...draft, title: draft.title.trim() })} className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Save note</button> : <button onClick={() => setEditing(true)} className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Edit note</button>}</div></div>
    </div>
  </div>
}
