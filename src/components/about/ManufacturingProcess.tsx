import { Container } from "@/components/common/Container";
import { aboutContent } from "@/data/about";

type Step = { title: string; text: string };

/** One column of the process: numbered diamonds joined by a thin vertical line. */
function StepColumn({ steps, start }: { steps: Step[]; start: number }) {
  return (
    <ol className="relative">
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-5 pb-9 last:pb-0">
          {/* connector to the next diamond */}
          {i < steps.length - 1 && (
            <span aria-hidden className="absolute left-[1.05rem] top-10 bottom-0 w-px bg-line" />
          )}
          <span
            aria-hidden
            className="relative mt-0.5 flex size-[2.1rem] shrink-0 rotate-45 items-center justify-center border border-gold bg-white"
          >
            <span className="-rotate-45 text-xs font-semibold text-brand">
              {String(start + i).padStart(2, "0")}
            </span>
          </span>
          <div>
            <h3 className="text-lg font-bold text-brand">{step.title}</h3>
            <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** "The Manufacturing Process": eight stages at our manufacturing partner, in two columns. */
export function ManufacturingProcess() {
  const { eyebrow, steps } = aboutContent.process;
  const half = Math.ceil(steps.length / 2);

  return (
    <section className="border-t border-line py-16 lg:py-20">
      <Container>
        <div className="flex items-center gap-5">
          <h2 className="shrink-0 text-xs font-semibold uppercase tracking-[0.3em] text-gold-text">{eyebrow}</h2>
          <span aria-hidden className="h-px flex-1 bg-gold/40" />
        </div>
        <div className="mt-10 grid gap-9 md:grid-cols-2 md:gap-16">
          <StepColumn steps={steps.slice(0, half)} start={1} />
          <StepColumn steps={steps.slice(half)} start={half + 1} />
        </div>
      </Container>
    </section>
  );
}
