import { Clock, Sun, Tag } from "lucide-react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";

// Large card with travel facts, used on the listing pages.
export default function DestinationCard({ place }) {
  const facts = [
    { icon: Sun, label: "Best time", value: place.bestTime },
    { icon: Clock, label: "Duration", value: place.duration },
    place.price && { icon: Tag, label: "Packages from", value: place.price },
  ].filter(Boolean);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover">
      <div className="relative aspect-[357/282] overflow-hidden bg-gold-pale">
        <Photo name={place.slug} alt={place.name} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="group-hover:scale-105" />
        <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white/92 px-3 py-1 text-[11.5px] font-semibold text-gold-dark">{place.tagline}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-2xl leading-tight font-medium">{place.name}</h3>
        <p className="mt-1.5 text-[13.5px] text-muted">{place.short}</p>

        <dl className="mt-4 mb-5 space-y-2 border-t border-line pt-4 text-[13px]">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="grid grid-cols-[120px_1fr] gap-2">
              <dt className="flex items-start gap-2 text-muted"><Icon size={14} className="mt-0.5 shrink-0 text-gold" /> {label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto grid grid-cols-2 gap-2.5">
          <Button href={`/destinations/${place.slug}`} variant="ghost" size="sm">View {place.shortName ?? place.name}</Button>
          <Button href={`/plan-trip?destination=${place.slug}`} size="sm">Plan Trip</Button>
        </div>
      </div>
    </article>
  );
}
