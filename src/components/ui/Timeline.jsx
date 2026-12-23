import Reveal from "./Reveal";

// Day-by-day travel plan with a dotted gold line.
export default function Timeline({ days }) {
  return (
    <ol>
      {days.map((day, index) => (
        <li key={day.title} className="group">
          <Reveal className="grid grid-cols-[52px_12px_1fr] gap-x-4 sm:grid-cols-[70px_12px_1fr] sm:gap-x-5">
            <span className="pt-0.5 text-xs font-semibold text-gold-dark">Day {index + 1}</span>
            <span aria-hidden className="relative flex justify-center">
              <span className="absolute top-3 -bottom-2 w-px bg-gold-light group-last:hidden" />
              <span className="relative mt-1.5 size-2.5 rounded-full border-2 border-gold bg-cream" />
            </span>
            <div className="pb-7">
              <h3 className="font-serif text-lg leading-snug font-medium">{day.title}</h3>
              <p className="mt-0.5 text-[13.5px] text-muted">{day.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
