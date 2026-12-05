// import {
//   Factory,
//   Globe2,
//   ShieldCheck,
//   Truck,
//   type LucideIcon,
// } from "lucide-react";
// import { Container } from "@/components/common/Container";
// import { SectionHeading } from "@/components/common/SectionHeading";
// import { homeContent } from "@/data/home";

// const icons: Record<string, LucideIcon> = {
//   factory: Factory,
//   shield: ShieldCheck,
//   truck: Truck,
//   globe: Globe2,
// };

// export function WhyChooseUs() {
//   const { eyebrow, title, items } = homeContent.whyUs;

//   return (
//     <section className="bg-surface py-20 lg:py-24">
//       <Container>
//         <SectionHeading eyebrow={eyebrow} title={title} />
//         <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//           {items.map((item) => {
//             const Icon = icons[item.icon] ?? ShieldCheck;
//             return (
//               <div
//                 key={item.title}
//                 className="rounded-lg border border-line bg-white p-6"
//               >
//                 <span className="flex size-12 items-center justify-center rounded-md bg-brand text-white">
//                   <Icon className="size-6" aria-hidden />
//                 </span>
//                 <h3 className="mt-5 font-semibold text-ink">{item.title}</h3>
//                 <p className="mt-2 text-sm leading-relaxed text-muted">
//                   {item.text}
//                 </p>
//               </div>
//             );
//           })}
//         </div>
//       </Container>
//     </section>
//   );
// }
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { homeContent } from "@/data/home";

export function WhyChooseUs() {
  const { eyebrow, title, text, items } = homeContent.whyUs;

  return (
    <section className="bg-surface py-20 lg:py-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            text={text}
            align="left"
          />
          <ButtonLink href="/contact" variant="outline" className="mt-8">
            Talk to our team
          </ButtonLink>
        </div>

        <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
          {items.map((item) => (
            <div key={item.title} className="border-t border-line py-6">
              <dt className="font-semibold text-ink">{item.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                {item.text}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
