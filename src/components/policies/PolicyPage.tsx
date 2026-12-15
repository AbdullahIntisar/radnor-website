import NextLink from "next/link";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import {
  POLICIES_UPDATED,
  policies,
  type Policy,
  type PolicyBlock,
} from "@/data/policies";

/** Turns email addresses in policy text into mailto links. */
function withLinks(text: string) {
  return text.split(/([\w.+-]+@[\w-]+\.[\w.]+)/g).map((part, i) =>
    /@/.test(part) && i % 2 === 1 ? (
      <a
        key={i}
        href={`mailto:${part}`}
        className="font-medium text-brand underline underline-offset-2"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}

function Block({ block }: { block: PolicyBlock }) {
  if (block.type === "p")
    return (
      <p className="leading-relaxed text-muted">{withLinks(block.text)}</p>
    );
  const List = block.type === "ol" ? "ol" : "ul";
  return (
    <List
      className={`space-y-2 pl-5 leading-relaxed text-muted ${block.type === "ol" ? "list-decimal" : "list-disc"} marker:text-gold-text`}
    >
      {block.items.map((item) => (
        <li key={item} className="pl-1">
          {withLinks(item)}
        </li>
      ))}
    </List>
  );
}

/** Shared layout for Privacy, Return, Refund and Terms pages. */
export function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <main className="flex-1">
      <PageHeader
        title={policy.title}
        text={`Last updated ${POLICIES_UPDATED}`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: policy.title }]}
      />
      <Container className="grid gap-12 py-14 lg:grid-cols-[14rem_1fr] lg:py-16">
        {/* Other policies */}
        <nav
          aria-label="Policies"
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">
            Policies
          </p>
          <ul className="space-y-1 text-sm">
            {policies.map((p) => (
              <li key={p.slug}>
                <NextLink
                  href={`/${p.slug}`}
                  aria-current={p.slug === policy.slug ? "page" : undefined}
                  className={
                    p.slug === policy.slug
                      ? "block rounded-md bg-brand px-3 py-1.5 font-semibold text-white"
                      : "block rounded-md px-3 py-1.5 text-ink transition-colors hover:bg-surface hover:text-brand"
                  }
                >
                  {p.title}
                </NextLink>
              </li>
            ))}
          </ul>
        </nav>

        <article className="max-w-3xl">
          {policy.intro.length > 0 && (
            <div className="space-y-4 border-b border-line pb-8 text-lg">
              {policy.intro.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </div>
          )}
          <div className="divide-y divide-line">
            {policy.sections.map((s) => (
              <section key={s.title} className="space-y-3 py-8">
                <h2 className="text-lg font-semibold text-ink">{s.title}</h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} block={b} />
                ))}
              </section>
            ))}
          </div>
        </article>
      </Container>
    </main>
  );
}
