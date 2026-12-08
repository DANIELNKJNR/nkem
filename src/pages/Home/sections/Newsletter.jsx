import { useState } from 'react'
import Container from '../../../components/ui/Container'
import Reveal from '../../../components/common/Reveal'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // MOCK: nothing is saved yet. Real storage comes with Supabase.
    setDone(true)
    setEmail('')
  }

  return (
    <section className="bg-green py-24 text-ivory md:py-32">
      <Container className="grid gap-10 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Newsletter</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-6xl">
            First access to new drops.
          </h2>
        </Reveal>

        <Reveal className="md:col-span-5 md:col-start-8" delay={0.1}>
          {done ? (
            <p role="status" className="font-serif text-2xl italic text-gold">
              Thank you. You are on the list.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex border-b border-ivory/60 focus-within:border-gold">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-ivory/50"
              />
              <button type="submit" className="px-2 text-xs uppercase tracking-[0.25em] transition-colors hover:text-gold">
                Join
              </button>
            </form>
          )}
        </Reveal>
      </Container>
    </section>
  )
}