import { useEffect, useRef, useState } from 'react'

/** @typedef {import('../types/auth').AuthDialogProps} AuthDialogProps */

const inputClass = 'h-11 w-full rounded-xl bg-[#eaeaea] px-4 font-normal placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-600'

/** @param {AuthDialogProps} props */
export default function AuthDialog({ register, onSuccess }) {
  const dialog = useRef(null)
  const request = useRef(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [visible, setVisible] = useState(false)
  const title = register ? 'Create an account' : 'Welcome Back!'

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => {
      request.current?.abort()
      element.close()
    }
  }, [])

  async function submit(event) {
    event.preventDefault()
    if (request.current) return
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    fields.email = fields.email.trim()
    if (register) fields.username = fields.username.trim()
    const controller = new AbortController()
    request.current = controller
    setBusy(true)
    setError('')
    try {
      const path = register ? '/api/auth/register' : import.meta.env.VITE_LOGIN_PATH || '/api/auth/login'
      const response = await fetch((import.meta.env.VITE_API_BASE_URL || '') + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
        signal: controller.signal,
      })
      /** @type {import('../types/auth').AuthResponse | null} */
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || (!register && response.status === 404
        ? 'The login endpoint is unavailable.' : 'Unable to complete your request. Please try again.'))
      if (!result?.data?.token || !result.data.user?.id) throw new Error('The server did not return a session.')
      onSuccess(result.data)
    } catch (err) {
      if (!controller.signal.aborted) setError(err.message)
    } finally {
      request.current = null
      if (!controller.signal.aborted) setBusy(false)
    }
  }

  return (
    <dialog ref={dialog} aria-labelledby="auth-title" onCancel={() => { window.location.hash = 'home' }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-sm overflow-y-auto rounded-2xl bg-white p-5 text-sm text-neutral-800 shadow-[0_24px_48px_-24px_#0004] backdrop:bg-slate-950/35 backdrop:backdrop-blur-sm sm:p-6">
      <header className="text-center">
        <h2 id="auth-title" className="text-xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 text-neutral-500">{register ? 'Please enter your account details.' : 'Please enter your login details.'}</p>
      </header>
      <form onSubmit={submit} className="mt-5 grid gap-3">
        {register && <label className="grid gap-1 font-medium">Username
          <input className={inputClass} name="username" autoComplete="username" placeholder="Your username" required pattern={'.*\\S.*'} />
        </label>}
        <label className="grid gap-1 font-medium">Email
          <input className={inputClass} name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
        <div>
          <label htmlFor="auth-password" className="font-medium">Password</label>
          <div className="relative mt-1">
            <input id="auth-password" className={inputClass + ' pr-12'} name="password" type={visible ? 'text' : 'password'}
              placeholder={register ? 'At least 6 characters' : 'Enter your password'} minLength={register ? 6 : undefined}
              autoComplete={register ? 'new-password' : 'current-password'} required />
            <button type="button" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)}
              className="absolute inset-y-0 right-0 grid w-12 place-items-center text-xs text-neutral-600">
              {visible ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button disabled={busy} className="h-11 rounded-xl bg-linear-to-b from-neutral-700 to-neutral-800 font-medium text-white hover:from-neutral-800 disabled:opacity-60">
          {busy ? 'Please wait…' : register ? 'Sign up' : 'Login'}
        </button>
      </form>
      <p className="mt-4 text-center text-neutral-500">
        {register ? 'Already have an account?' : 'Don’t have an account?'}{' '}
        <a className="font-medium text-neutral-800 underline underline-offset-2" href={register ? '#sign-in' : '#sign-up'}>
          {register ? 'Log in' : 'Register now'}
        </a>
      </p>
      <button type="button" className="mx-auto mt-2 block px-3 py-1 text-xs text-neutral-600 hover:underline"
        onClick={() => { window.location.hash = 'home' }}>Close</button>
    </dialog>
  )
}
