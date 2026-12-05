import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center">
      <Container className="py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-text">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/products" variant="outline">
            Browse Products
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
