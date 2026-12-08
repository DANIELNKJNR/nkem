import { useLocation } from 'react-router'
import Container from '../../components/ui/Container'
import Button from '../../components/ui/Button'

export default function ComingSoon() {
  const { pathname } = useLocation()
  return (
    <Container className="py-24 text-center">
      <p className="text-[11px] uppercase tracking-[0.3em] text-earth">{pathname}</p>
      <h1 className="mt-4 font-serif text-5xl md:text-7xl">Coming soon</h1>
      <p className="mx-auto mt-6 max-w-md text-obsidian/70">
        This page is built in a later stage.
      </p>
      <Button to="/shop" className="mt-10">Back to shop</Button>
    </Container>
  )
}