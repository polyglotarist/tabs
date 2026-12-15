import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { ApiError, api } from '../api/client'
import { useDemoInfo } from '../api/hooks'
import type { AuthResponse } from '../api/types'
import { DEMO_LOGIN } from '../lib/demo'
import { saveSession, useSession } from '../lib/session'
import { Field } from '../components/Field'

/** Sign in, or create an account when `register` is set. Returns to where the visitor came from. */
export function SignInPage({ register = false }: { register?: boolean }) {
  const session = useSession()
  const isDemo = useDemoInfo().data?.demo ?? false
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/'

  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (session && !busy) return <Navigate to={from} replace />

  function submit(e: FormEvent) {
    e.preventDefault()
    void run(() =>
      register
        ? api.register({ displayName: displayName.trim(), email: email.trim(), password })
        : api.login({ email: email.trim(), password }),
    )
  }

  async function run(request: () => Promise<AuthResponse>) {
    setErrors({})
    setFormError(null)
    setBusy(true)
    try {
      saveSession(await request())
      navigate(from, { replace: true })
    } catch (err) {
      if (err instanceof ApiError && Object.keys(err.fieldErrors).length) setErrors(err.fieldErrors)
      else setFormError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-sm pt-6 sm:pt-12">
      <h1 className="text-center text-3xl font-bold tracking-tight">{register ? 'Create an account' : 'Sign in'}</h1>
      <p className="mt-2 text-center text-sm text-muted">
        {register ? 'Accounts can add and edit songs.' : 'Sign in to add and edit songs.'}
      </p>

      <form onSubmit={submit} className="card mt-8 flex flex-col gap-4 p-6" noValidate>
        {register && (
          <Field label="Name" error={errors.displayName}>
            <input className="input" autoComplete="name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required />
          </Field>
        )}
        <Field label="Email" error={errors.email}>
          <input className="input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </Field>
        <Field label="Password" error={errors.password} hint={register ? 'At least 8 characters.' : undefined}>
          <input
            className="input"
            type="password"
            autoComplete={register ? 'new-password' : 'current-password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Field>

        {formError && (
          <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300" role="alert">
            {formError}
          </p>
        )}
        <button className="btn btn-primary mt-2" disabled={busy}>
          {busy ? 'Please wait…' : register ? 'Create account' : 'Sign in'}
        </button>
      </form>

      {isDemo && (
        <button className="btn mt-4 w-full justify-center" disabled={busy} onClick={() => void run(() => api.login(DEMO_LOGIN))}>
          Try it as a demo player
        </button>
      )}

      <p className="mt-6 text-center text-sm text-muted">
        {register ? 'Already have an account? ' : 'New here? '}
        <Link to={register ? '/signin' : '/register'} state={{ from }} className="text-amber-300 underline-offset-2 hover:underline">
          {register ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </div>
  )
}
