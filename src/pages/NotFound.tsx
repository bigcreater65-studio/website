import { Seo } from '../seo/Seo'
import { Container, Button } from '../components/ui'

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you're looking for doesn't exist." path="/404/" noIndex />
      <section className="flex min-h-[60vh] items-center bg-[var(--color-bg)] py-28">
        <Container className="max-w-xl text-center">
          <p className="text-gradient text-6xl font-bold">404</p>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">Page not found</h1>
          <p className="mt-3 text-sm text-[var(--color-muted)]">
            The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button to="/" variant="primary">
              Back to Home
            </Button>
            <Button to="/contact/" variant="secondary">
              Contact Us
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
