import Link from "next/link";
import { guides } from "@/data/content";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";

export default function GuideCards() {
  return (
    <div className="grid gap-5.5 sm:grid-cols-2 lg:grid-cols-3">
      {guides.map((guide, index) => (
        <Reveal key={guide.slug} delay={index * 0.1}>
          <Link href={`/destinations/${guide.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover">
            <span className="relative block h-[226px] overflow-hidden bg-gold-pale">
              <Photo name={guide.slug} alt="" sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="group-hover:scale-105" />
            </span>
            <span className="block px-5 pt-4.5 pb-5.5">
              <span className="block text-xs font-medium text-gold-dark">{guide.label}</span>
              <span className="mt-1.5 block font-serif text-xl leading-tight font-medium">{guide.title}</span>
              <span className="mt-2 block text-[13px] text-muted">{guide.text}</span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
