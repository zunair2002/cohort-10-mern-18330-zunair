import LandingPage from './pages/landingpage/landingpage'
import { useEffect, useState } from 'react'
import AuthDialog from './components/AuthDialog'
import DashboardPage from './pages/dashboard/dashboard'
import NotesPage from './pages/dashboard/notes/NotesPage'
import TasksPage from './pages/dashboard/tasks/TasksPage'
import FavoritesPage from './pages/dashboard/favorites/FavoritesPage'

/** @typedef {import('./types/auth').AuthSession} AuthSession */

/** @returns {AuthSession | null} */
function readSession() {
  try {
    const data = JSON.parse(sessionStorage.getItem('stacknote.session'))
    if (!data?.token || !data.user?.id) return null
    const payload = data.token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(payload)).exp * 1000 > Date.now() ? data : null
  } catch {
    return null
  }
}

function App() {
  const [session, setSession] = useState(readSession)
  const [hash, setHash] = useState(window.location.hash)
  const [notes, setNotes] = useState([])
  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  /** @param {AuthSession} data */
  function enterDashboard(data) {
    try { sessionStorage.setItem('stacknote.session', JSON.stringify(data)) } catch { /* Storage is optional. */ }
    setSession(data)
    window.location.hash = 'dashboard'
  }

  async function requestNotes(path = '', options = {}) {
    const response = await fetch((import.meta.env.VITE_API_BASE_URL || '') + `/api/notes${path}`, {
      ...options,
      headers: { Authorization: `Bearer ${session.token}`, ...(options.body ? { 'Content-Type': 'application/json' } : {}) },
    })
    const result = response.status === 204 ? null : await response.json().catch(() => null)
    if (!response.ok) throw new Error(result?.message || 'Unable to update notes.')
    return result?.data
  }

  async function saveNote(note) {
    const data = await requestNotes(note.id ? `/${note.id}` : '', {
      method: note.id ? 'PATCH' : 'POST', body: JSON.stringify(note),
    })
    setNotes((current) => note.id
      ? current.map((item) => item.id === data.note.id ? data.note : item)
      : [data.note, ...current])
  }

  async function deleteNote(note) {
    await requestNotes(`/${note.id}`, { method: 'DELETE' })
    setNotes((current) => current.filter((item) => item.id !== note.id))
  }

  async function toggleFavorite(note) {
    const data = await requestNotes(`/${note.id}/favorite`, {
      method: 'PATCH', body: JSON.stringify({ isFavorite: !note.isFavorite }),
    })
    setNotes((current) => current.map((item) => item.id === data.note.id ? data.note : item))
  }

  useEffect(() => {
    if (!session) return undefined
    const controller = new AbortController()
    fetch((import.meta.env.VITE_API_BASE_URL || '') + '/api/notes', {
      signal: controller.signal,
      headers: { Authorization: `Bearer ${session.token}` },
    })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Unable to load notes.')))
      .then((result) => setNotes(result.data.notes))
      .catch((error) => { if (error.name !== 'AbortError') setNotes([]) })
    return () => controller.abort()
  }, [session])

  function completeNote(note) {
    return saveNote({ ...note, status: 'Ready', completing: true })
  }

  if (session) return (
    (() => {
      const pageProps = { user: session.user, notes, onSaveNote: saveNote, onDeleteNote: deleteNote, onCompleteNote: completeNote, onToggleFavorite: toggleFavorite, onLogout: () => {
      try { sessionStorage.removeItem('stacknote.session') } catch { /* Local logout still continues. */ }
      setNotes([])
      setSession(null)
      window.location.hash = 'home'
      }}
      const pages = { '#notes': NotesPage, '#tasks': TasksPage, '#favorites': FavoritesPage }
      const Page = pages[hash] || DashboardPage
      return <Page {...pageProps} />
    })()
  )

  return <>
    <LandingPage />
    {['#sign-in', '#sign-up', '#dashboard'].includes(hash) &&
      <AuthDialog key={hash} register={hash === '#sign-up'} onSuccess={enterDashboard} />}
  </>
}

export default App
