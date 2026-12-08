import Container from '../../components/ui/Container'
import Button from '../../components/ui/Button'

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-[11px] uppercase tracking-[0.3em] text-earth">404</p>
      <h1 className="mt-4 font-serif text-5xl md:text-7xl">Page not found</h1>
      <p className="mx-auto mt-6 max-w-md text-obsidian/70">
        The page you are looking for does not exist or has moved.
      </p>
      <Button to="/shop" className="mt-10">Back to shop</Button>
    </Container>
  )
}