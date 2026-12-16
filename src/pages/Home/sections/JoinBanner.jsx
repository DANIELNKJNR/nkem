import Container from '../../../components/ui/Container'
import Button from '../../../components/ui/Button'
import Reveal from '../../../components/common/Reveal'
import { useAuth } from '../../../features/auth/useAuth'

export default function JoinBanner() {
  const { user, loading } = useAuth()

  // Hide while checking, and for anyone already logged in.
  if (loading || user) return null

  return (
    <section className="bg-earth text-ivory">
      <Container className="grid items-center gap-8 py-14 md:grid-cols-12 md:py-16">
        <Reveal className="md:col-span-7">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Members</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
            Make it yours. <span className="italic text-gold">Join NKEM.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm text-ivory/80">
            Create an account to save your favourites and follow your orders.
          </p>
        </Reveal>

        <Reveal className="flex flex-wrap gap-4 md:col-span-5 md:justify-end" delay={0.1}>
          <Button variant="light" to="/register">Create account</Button>
          <Button variant="outline" to="/login">Log in</Button>
        </Reveal>
      </Container>
    </section>
  )
}