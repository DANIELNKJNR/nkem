import { useNavigate } from 'react-router'
import Container from '../../components/ui/Container'
import Button from '../../components/ui/Button'
import { useAuth } from '../../features/auth/useAuth'
import { useAsync } from '../../hooks/useAsync'
import { supabase } from '../../services/supabase/client'

async function getProfile(id) {
  const { data, error } = await supabase
    .from('profiles')
    .select('full_name, role')
    .eq('id', id)
    .maybeSingle()
  if (error) throw error
  return data
}

export default function Account() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { data: profile, loading } = useAsync(() => getProfile(user.id), [user.id])

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/', { replace: true })
  }

  const name = profile?.full_name || 'there'

  return (
    <Container>
      <p className="text-[11px] uppercase tracking-[0.3em] text-earth">My account</p>
      <h1 className="mt-3 font-serif text-5xl md:text-7xl">
        {loading ? '…' : `Hello, ${name}`}
      </h1>
      <p className="mt-4 text-obsidian/70">{user.email}</p>

      <div className="mt-12 grid gap-px bg-obsidian/15 md:grid-cols-2">
        <div className="bg-ivory p-8">
          <h2 className="font-serif text-3xl">Orders</h2>
          <p className="mt-2 text-sm text-obsidian/60">Your order history will appear here.</p>
        </div>
        <div className="bg-ivory p-8">
          <h2 className="font-serif text-3xl">Addresses</h2>
          <p className="mt-2 text-sm text-obsidian/60">Saved delivery addresses will appear here.</p>
        </div>
      </div>

      <Button variant="outline" onClick={handleLogout} className="mt-12">
        Log out
      </Button>
    </Container>
  )
}