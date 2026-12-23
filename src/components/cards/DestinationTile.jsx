import Link from "next/link";
import Photo from "@/components/ui/Photo";

// Small portrait card: photo, name, tagline and a round arrow.
export default function DestinationTile({ place }) {
  return (
    <Link href={`/destinations/${place.slug}`} className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <span className="relative block aspect-[173/210] overflow-hidden bg-gold-pale">
        <Photo name={place.slug} alt={place.name} sizes="(min-width: 1024px) 180px, (min-width: 768px) 33vw, 50vw" className="group-hover:scale-107" />
      </span>
      <span className="flex flex-1 items-center justify-between gap-2 px-3 py-3">
        <span>
          <span className="block text-[13.5px] leading-snug font-semibold">{place.name}</span>
          <span className="block text-[11px] leading-snug text-muted">{place.tagline}</span>
        </span>
        <span aria-hidden className="grid size-7.5 shrink-0 place-items-center rounded-full bg-gold text-sm text-white transition-transform group-hover:translate-x-0.5">→</span>
      </span>
    </Link>
  );
}
