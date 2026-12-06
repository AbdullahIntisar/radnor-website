import { Container } from "@/components/common/Container";

/** Grey pulsing blocks shown for a moment while a category or product page loads. */

function Block({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-md bg-surface ${className}`} />;
}

export function CategoryPageSkeleton() {
  return (
    <div aria-hidden>
      <div className="border-b border-line bg-surface">
        <Container className="space-y-4 py-10 lg:py-14">
          <Block className="h-4 w-48 bg-line/60" />
          <Block className="h-9 w-72 bg-line/60" />
        </Container>
      </div>
      <Container className="py-12 lg:py-16">
        <Block className="h-11 w-full" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <Block key={i} className="aspect-[3/4]" />
          ))}
        </div>
      </Container>
    </div>
  );
}

export function ProductPageSkeleton() {
  return (
    <Container className="py-8 lg:py-12" aria-hidden>
      <Block className="h-4 w-64" />
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <Block className="aspect-square" />
        <div className="space-y-4">
          <Block className="h-4 w-40" />
          <Block className="h-10 w-3/4" />
          <Block className="h-4 w-24" />
          <Block className="mt-8 h-40 w-full" />
        </div>
      </div>
    </Container>
  );
}
