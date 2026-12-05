import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Container } from "./Container";

type PageHeaderProps = {
  title: string;
  text?: string;
  breadcrumbs?: Crumb[];
};

/** Title band at the top of every inner page. */
export function PageHeader({ title, text, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="border-b border-line bg-surface">
      <Container className="py-10 lg:py-14">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        {text && (
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">{text}</p>
        )}
      </Container>
    </section>
  );
}
