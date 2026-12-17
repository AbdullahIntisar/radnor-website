import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import NextLink from "next/link";
import { FileText, Globe2, PenLine, Tag, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { CustomOrderCTA } from "@/components/common/CustomOrderCTA";
import { ItemCodeTable } from "@/components/products/ItemCodeTable";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductEnquiry } from "@/components/products/ProductEnquiry";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductSelectionProvider } from "@/components/products/ProductSelection";
import { ProductVariants } from "@/components/products/ProductVariants";
import { ProductPageSkeleton } from "@/components/products/Skeletons";
import {
  getCategoryById,
  getCategoryHref,
  getProductBySlug,
  getProductHref,
  getProducts,
  getRelatedProducts,
  getSiblingProducts,
  getVariantImageIndex,
  toListItem,
  formatCodeRanges,
} from "@/lib/products";

// Short promises under the quote box. Edit when the client confirms certifications.
const productAssurances = [
  { icon: ShieldCheck, text: "Made in ISO 13485 and CE certified facilities" },
  { icon: Tag, text: "OEM and private-label marking available" },
  { icon: Globe2, text: "Worldwide shipping with export documents" },
];

export function generateStaticParams() {
  return getProducts().map((p) => {
    const [, , category, slug] = getProductHref(p).split("/");
    return { category, slug };
  });
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[category]/[slug]">): Promise<Metadata> {
  const { category, slug } = await params;
  const product = getProductBySlug(category, slug);
  if (!product) return {};
  return {
    title: product.name,
    description:
      product.uses?.length === 1
        ? `${product.name}. ${product.uses[0].text}`
        : (product.shortDescription ?? `${product.name} (SKU ${product.sku}), available for B2B quotation.`),
  };
}

type Params = PageProps<"/products/[category]/[slug]">["params"];

export default function ProductPage({ params }: PageProps<"/products/[category]/[slug]">) {
  // Suspense lets Next.js show the layout instantly while the product is resolved from the URL.
  return (
    <main className="flex-1">
      <Suspense fallback={<ProductPageSkeleton />}>
        <ProductDetail params={params} />
      </Suspense>
    </main>
  );
}

async function ProductDetail({ params }: { params: Params }) {
  const { category: categorySlug, slug } = await params;
  const product = getProductBySlug(categorySlug, slug);
  if (!product) notFound();

  const category = getCategoryById(product.categoryId);
  const subcategory = category?.subcategories.find((s) => s.id === product.subcategoryId);
  const siblings = getSiblingProducts(product).map(toListItem);
  const related = getRelatedProducts(product);
  const specs = product.specifications ?? [];
  const features = product.features ?? [];
  const uses = product.uses ?? [];
  const describedVariants = (product.variants ?? []).filter((v) => v.description);
  const variants = product.variants ?? [];
  const hasVariants = variants.length > 0;

  return (
    <>
      <Container className="py-8 lg:py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            ...(category ? [{ label: category.name, href: getCategoryHref(category) }] : []),
            { label: product.name },
          ]}
        />

        <ProductSelectionProvider>
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <ProductGallery images={product.images} name={product.name} sku={product.sku} />
            </div>

            <div>
              <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{product.name}</h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <span className="rounded-md bg-surface px-2.5 py-1 text-muted ring-1 ring-line">
                  {hasVariants ? (
                    <>
                      <span className="font-semibold text-ink">{variants.length}</span> item codes
                    </>
                  ) : (
                    <>
                      Item code <span className="font-semibold text-ink">{product.sku}</span>
                    </>
                  )}
                </span>
                {category && (
                  <NextLink href={getCategoryHref(category)} className="text-muted underline underline-offset-2 hover:text-brand">
                    {category.name}
                  </NextLink>
                )}
                {subcategory && <span className="text-muted">{subcategory.name}</span>}
              </div>

              {product.shortDescription && (
                <p className="mt-5 leading-relaxed text-muted">{product.shortDescription}</p>
              )}

              <div className="mt-6">
                {hasVariants ? (
                  <ItemCodeTable product={toListItem(product)} variants={variants} imageIndex={getVariantImageIndex(product)}
                    images={product.images}
                  />
                ) : (
                  <ProductEnquiry item={toListItem(product)} />
                )}
              </div>

              <ProductVariants items={siblings} />

              <div className="mt-8 flex gap-3 rounded-lg border border-line p-4">
                <PenLine className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                <p className="text-sm leading-relaxed text-muted">
                  <span className="block font-semibold text-ink">Need a different size, finish or your own logo?</span>
                  We can make a variant of this instrument to your specification.{" "}
                  <NextLink href="/contact" className="font-semibold text-brand underline underline-offset-2">
                    Request a variant
                  </NextLink>
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-muted">
                {productAssurances.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2.5">
                    <Icon className="size-4 shrink-0 text-brand" aria-hidden />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ProductSelectionProvider>

        {/* Details */}
        <section className="mt-16 border-t border-line pt-10 lg:mt-20">
          <div className="max-w-3xl space-y-10">
            {(product.shortDescription || describedVariants.length > 0) && (
              <div>
                <h2 className="text-xl font-semibold text-ink">Description</h2>
                {product.shortDescription && (
                  <p className="mt-4 leading-relaxed text-muted">{product.shortDescription}</p>
                )}
                {describedVariants.length > 0 && (
                  <dl className="mt-4 divide-y divide-line border-y border-line">
                    {describedVariants.map((v) => (
                      <div key={v.sku} className="grid gap-1 py-2.5 sm:grid-cols-[8rem_1fr] sm:gap-4">
                        <dt className="text-sm font-semibold text-ink">{v.sku}</dt>
                        <dd className="text-sm leading-relaxed text-muted">{v.description}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            )}

            {uses.length === 1 ? (
              <div>
                <h2 className="text-xl font-semibold text-ink">Uses</h2>
                <p className="mt-4 leading-relaxed text-muted">{uses[0].text}</p>
              </div>
            ) : uses.length > 1 ? (
              <div>
                <h2 className="text-xl font-semibold text-ink">Uses</h2>
                <ul className="mt-4 space-y-4">
                  {uses.map((use) => (
                    <li key={use.text} className="border-l-2 border-gold pl-4">
                      <span className="block text-xs font-semibold tracking-wide text-gold-text">
                        {formatCodeRanges(use.codes)}
                      </span>
                      <span className="mt-1 block leading-relaxed text-muted">{use.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {features.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-ink">Key features</h2>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted marker:text-brand">
                  {features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-xl font-semibold text-ink">Specifications</h2>
              <div className="mt-4 overflow-hidden rounded-lg border border-line">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-line">
                    <tr className="bg-surface">
                      <th scope="row" className="w-1/3 px-4 py-3 align-top font-semibold text-ink">
                        {hasVariants ? "Item codes" : "Item code"}
                      </th>
                      <td className="px-4 py-3 font-semibold text-ink">
                        {hasVariants ? variants.map((v) => v.sku).join(", ") : product.sku}
                      </td>
                    </tr>
                    {specs.map((spec) => (
                      <tr key={spec.label}>
                        <th scope="row" className="px-4 py-3 font-medium text-muted">{spec.label}</th>
                        <td className="px-4 py-3 text-ink">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {product.documents && product.documents.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-ink">Documents</h2>
                <ul className="mt-4 space-y-2">
                  {product.documents.map((doc) => (
                    <li key={doc.url}>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                      >
                        <FileText className="size-4" aria-hidden />
                        {doc.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </Container>

      {related.length > 0 && (
        <section className="border-t border-line py-16">
          <Container>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Related instruments</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} item={toListItem(p)} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CustomOrderCTA />
    </>
  );
}
