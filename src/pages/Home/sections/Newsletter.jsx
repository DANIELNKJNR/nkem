import { useState } from 'react'
import Container from '../../../components/ui/Container'
import Reveal from '../../../components/common/Reveal'

const glyphSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" fill="none" stroke="#D4AF37" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M50 50a4 4 0 0 1 8 0a8 8 0 0 1-16 0a12 12 0 0 1 24 0a16 16 0 0 1-32 0"/><g fill="#D4AF37" stroke="none"><circle cx="140" cy="40" r="3.5"/><circle cx="155" cy="40" r="3.5"/><circle cx="170" cy="40" r="3.5"/></g><path d="M10 125l20-22 20 30 20-26 20 30"/><circle cx="180" cy="150" r="9"/><path d="M180 132v-10M194 138l7-7M166 138l-7-7M198 150h12M162 150h-12"/><path d="M100 195h30l-15-28z"/><path d="M20 205q20-30 40 0M20 222q20-22 40 0"/><path d="M205 62v40M188 78h34"/><path d="M120 85c20-22 40 22 60 0"/></svg>`

const glyphUrl = `url("data:image/svg+xml,${encodeURIComponent(glyphSvg)}")`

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
    <section className="relative overflow-hidden bg-green py-24 text-ivory md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: glyphUrl,
          backgroundSize: '240px 240px',
          backgroundRepeat: 'repeat',
          opacity: 0.3,
        }}
      />

      <Container className="relative z-10 grid gap-10 md:grid-cols-12 md:items-end">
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