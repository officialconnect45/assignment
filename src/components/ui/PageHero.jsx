import Link from "next/link";
import Photo from "./Photo";
import Reveal from "./Reveal";

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[12.5px] text-muted">
      <ol className="flex flex-wrap gap-2">
        {[{ label: "Home", href: "/" }, ...items].map((item) => (
          <li key={item.label} className="flex gap-2 not-first:before:text-gold-light not-first:before:content-['/']">
            {item.href ? <Link href={item.href} className="hover:text-gold-dark">{item.label}</Link> : <span aria-current="page" className="text-ink">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Top banner for inner pages. Without an image it becomes a short, plain header.
export default function PageHero({ breadcrumbs, eyebrow, title, text, image, children }) {
  return (
    <section className="relative bg-linear-to-b from-white to-cream">
      {image && (
        <div className="photo-fade relative h-52 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[56%]">
          <Photo name={image} alt="" preload sizes="(min-width: 768px) 60vw, 100vw" />
        </div>
      )}

      <div className={`wrap relative flex flex-col justify-center ${image ? "py-8 md:min-h-[440px] md:py-14" : "pt-9 pb-2 md:pt-11"}`}>
        <Reveal className={image ? "md:max-w-[520px]" : "max-w-[760px]"}>
          <Breadcrumbs items={breadcrumbs} />
          {eyebrow && <p className="mt-4 text-[11px] font-medium tracking-[0.18em] text-gold-dark uppercase">{eyebrow}</p>}
          <h1 className="mt-3 font-serif text-[clamp(34px,4.6vw,58px)] leading-[1.1]">{title}</h1>
          {text && <p className="mt-3.5 max-w-[500px] text-body">{text}</p>}
          {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
