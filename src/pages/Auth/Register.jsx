import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import AuthShell from '../../components/auth/AuthShell'
import { AuthForm, AuthField, AuthItem } from '../../components/auth/AuthForm'
import Button from '../../components/ui/Button'
import { supabase } from '../../services/supabase/client'

export default function Register() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    })

    setBusy(false)
    if (error) {
      setError(error.message)
      return
    }

    // With "Confirm email" on, there is no session until the link is clicked.
    if (!data.session) {
      setNotice('Account created. Check your email to confirm it, then log in.')
      return
    }
    navigate('/', { replace: true })
  }

  return (
    <AuthShell
      title="Join NKEM"
      subtitle="Create an account to save favourites and follow orders."
      footer={
        <>
          Already a member?{' '}
          <Link to="/login" className="text-gold underline underline-offset-4">
            Log in
          </Link>
        </>
      }
    >
      <AuthForm onSubmit={handleSubmit}>
        <AuthField id="full-name" label="Full name" type="text" required autoComplete="name"
          value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <AuthField id="email" label="Email" type="email" required autoComplete="email"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <AuthField id="password" label="Password (8+ characters)" type="password" required
          minLength={8} autoComplete="new-password" value={password}
          onChange={(e) => setPassword(e.target.value)} />

        {error && <p role="alert" className="text-sm text-terracotta">{error}</p>}
        {notice && <p role="status" className="text-sm text-gold">{notice}</p>}

        <AuthItem>
          <Button type="submit" variant="light" disabled={busy} className="w-full">
            {busy ? 'Creating…' : 'Create account'}
          </Button>
        </AuthItem>
      </AuthForm>
    </AuthShell>
  )
}