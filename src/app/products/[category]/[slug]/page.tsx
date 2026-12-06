import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductEnquiry } from "@/components/products/ProductEnquiry";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductPageSkeleton } from "@/components/products/Skeletons";
import {
  getCategoryById,
  getCategoryHref,
  getProductBySlug,
  getProductHref,
  getProducts,
  getRelatedProducts,
  toListItem,
} from "@/lib/products";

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
      product.shortDescription ?? `${product.name} (SKU ${product.sku}), available for B2B quotation.`,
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
  const related = getRelatedProducts(product);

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

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <ProductGallery images={product.images} name={product.name} sku={product.sku} />

          <div>
            {category && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">
                {category.name}
                {subcategory && ` · ${subcategory.name}`}
              </p>
            )}
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-muted">
              SKU: <span className="font-semibold text-ink">{product.sku}</span>
            </p>

            {product.shortDescription && (
              <p className="mt-5 leading-relaxed text-muted">{product.shortDescription}</p>
            )}

            <div className="mt-8">
              <ProductEnquiry item={toListItem(product)} />
            </div>

            {product.specifications && product.specifications.length > 0 && (
              <div className="mt-10">
                <h2 className="text-lg font-semibold text-ink">Specifications</h2>
                <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
                  {product.specifications.map((spec) => (
                    <div key={spec.label} className="grid grid-cols-3 gap-4 py-3">
                      <dt className="text-muted">{spec.label}</dt>
                      <dd className="col-span-2 font-medium text-ink">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {product.documents && product.documents.length > 0 && (
              <div className="mt-10">
                <h2 className="text-lg font-semibold text-ink">Documents</h2>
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
        </div>

        {product.description && (
          <section className="mt-16 max-w-3xl">
            <h2 className="text-xl font-semibold text-ink">Product description</h2>
            <p className="mt-4 whitespace-pre-line leading-relaxed text-muted">
              {product.description}
            </p>
          </section>
        )}
      </Container>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface py-16">
          <Container>
            <SectionHeading eyebrow="More in this category" title="Related products" align="left" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} item={toListItem(p)} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
