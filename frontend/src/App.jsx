import LandingPage from './pages/landingpage/landingpage'
import { useEffect, useState } from 'react'
import AuthDialog from './components/AuthDialog'
import DashboardPage from './pages/dashboard/dashboard'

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

  if (session) return (
    <DashboardPage user={session.user} onLogout={() => {
      try { sessionStorage.removeItem('stacknote.session') } catch { /* Local logout still continues. */ }
      setSession(null)
      window.location.hash = 'home'
    }} />
  )

  return <>
    <LandingPage />
    {['#sign-in', '#sign-up', '#dashboard'].includes(hash) &&
      <AuthDialog key={hash} register={hash === '#sign-up'} onSuccess={enterDashboard} />}
  </>
}

export default App
