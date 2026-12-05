import { AboutSection } from "@/components/home/AboutSection";
import { CategorySection } from "@/components/home/CategorySection";
import { CTASection } from "@/components/home/CTASection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { HeroSection } from "@/components/home/HeroSection";
import { ManufacturingSection } from "@/components/home/ManufacturingSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <AboutSection />
      <WhyChooseUs />
      <ManufacturingSection />
      <CTASection />
    </main>
  );
}
