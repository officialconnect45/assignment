import Link from "next/link";
import Reveal from "./Reveal";

// Standard page section: spacing, optional tinted background and heading row.
export default function Section({ id, title, text, link, tinted = false, narrow = false, children }) {
  return (
    <section id={id} className={`scroll-mt-20 py-14 md:py-19 ${tinted ? "bg-sand" : ""}`}>
      <div className={`wrap ${narrow ? "max-w-[900px]" : ""}`}>
        {title && (
          <Reveal className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-5">
            <div className="max-w-[560px]">
              <h2 className="font-serif text-[clamp(26px,3.2vw,36px)] leading-tight font-medium">{title}</h2>
              {text && <p className="mt-2 text-sm text-muted">{text}</p>}
            </div>
            {link && (
              <Link href={link.href} className="group shrink-0 pb-1.5 text-[13px] font-medium text-gold-dark hover:underline">
                {link.label} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </Link>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
