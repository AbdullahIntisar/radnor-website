// import { Container } from "@/components/common/Container";
// import { SectionHeading } from "@/components/common/SectionHeading";
// import { homeContent } from "@/data/home";

// export function ManufacturingSection() {
//   const { eyebrow, title, text, steps } = homeContent.manufacturing;

//   return (
//     <section className="bg-navy py-20 text-white lg:py-24">
//       <Container>
//         <SectionHeading
//           eyebrow={eyebrow}
//           title={title}
//           text={text}
//           tone="light"
//         />
//         <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//           {steps.map((step, i) => (
//             <li
//               key={step.title}
//               className="relative border-t border-white/15 pt-6"
//             >
//               <span
//                 className="absolute -top-px left-0 h-0.5 w-12 bg-gold"
//                 aria-hidden
//               />
//               <span className="font-display text-3xl font-bold text-gold">
//                 {String(i + 1).padStart(2, "0")}
//               </span>
//               <h3 className="mt-3 font-semibold">{step.title}</h3>
//               <p className="mt-2 text-sm leading-relaxed text-white/65">
//                 {step.text}
//               </p>
//             </li>
//           ))}
//         </ol>
//       </Container>
//     </section>
//   );
// }
import { Container } from "@/components/common/Container";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { homeContent } from "@/data/home";

export function ManufacturingSection() {
  const { eyebrow, title, text, steps } = homeContent.manufacturing;

  return (
    <section className="bg-navy py-20 text-white lg:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {eyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h2>
          </div>
          <p className="leading-relaxed text-white/70 lg:max-w-md lg:justify-self-end">
            {text}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <figure key={step.title}>
              {/* Replace with real workshop photos when supplied */}
              <ImagePlaceholder
                tone="dark"
                label={`${step.title} photo`}
                className="aspect-[4/5] rounded-md"
              />
              <figcaption className="mt-4">
                <p className="font-semibold">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/65">
                  {step.text}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
