import { steps } from "@/data/content";
import Reveal from "@/components/ui/Reveal";

// "How it works": a row joined by a dashed line, or a column on small screens.
export default function Steps() {
  return (
    <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
      {steps.map((step, index) => (
        <li key={step.title} className="group relative lg:pr-6">
          <span aria-hidden className="absolute top-5.5 right-2 left-13 hidden border-t border-dashed border-gold-light group-last:hidden lg:block" />
          <Reveal delay={index * 0.12} className="flex gap-4 lg:block">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold bg-cream font-serif text-xl text-gold-dark">{index + 1}</span>
            <div className="lg:mt-4">
              <h3 className="font-serif text-[19px] leading-snug font-medium">{step.title}</h3>
              <p className="mt-1.5 text-[13px] text-muted">{step.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
