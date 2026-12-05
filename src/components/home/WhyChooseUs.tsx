import {
  Factory,
  Globe2,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeContent } from "@/data/home";

const icons: Record<string, LucideIcon> = {
  factory: Factory,
  shield: ShieldCheck,
  truck: Truck,
  globe: Globe2,
};

export function WhyChooseUs() {
  const { eyebrow, title, items } = homeContent.whyUs;

  return (
    <section className="bg-surface py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = icons[item.icon] ?? ShieldCheck;
            return (
              <div
                key={item.title}
                className="rounded-lg border border-line bg-white p-6"
              >
                <span className="flex size-12 items-center justify-center rounded-md bg-brand text-white">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
