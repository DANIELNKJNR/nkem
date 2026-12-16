import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import AuthShell from '../../components/auth/AuthShell'
import { AuthForm, AuthField, AuthItem } from '../../components/auth/AuthForm'
import Button from '../../components/ui/Button'
import { supabase } from '../../services/supabase/client'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    setBusy(false)
    if (error) {
      setError(error.message)
      return
    }
    navigate(location.state?.from ?? '/', { replace: true })
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to your NKEM account."
      footer={
        <>
          New to NKEM?{' '}
          <Link to="/register" className="text-gold underline underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <AuthForm onSubmit={handleSubmit}>
        <AuthField id="email" label="Email" type="email" required autoComplete="email"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <AuthField id="password" label="Password" type="password" required
          autoComplete="current-password" value={password}
          onChange={(e) => setPassword(e.target.value)} />

        {error && <p role="alert" className="text-sm text-terracotta">{error}</p>}

        <AuthItem>
          <Button type="submit" variant="light" disabled={busy} className="w-full">
            {busy ? 'Logging in…' : 'Log in'}
          </Button>
        </AuthItem>
      </AuthForm>
    </AuthShell>
  )
}