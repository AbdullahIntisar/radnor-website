import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CategoryCard } from "@/components/products/CategoryCard";
import { homeContent } from "@/data/home";
import { getCategories, getFeaturedCategories } from "@/lib/products";

export function CategorySection() {
  const categories = getFeaturedCategories();
  const total = getCategories().length;

  return (
    <section className="py-20 lg:py-24">
      <Container>
        <SectionHeading {...homeContent.categories} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <ButtonLink href="/products" variant="outline">
            View All {total} Categories
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
