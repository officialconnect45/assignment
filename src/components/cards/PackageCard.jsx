import { CalendarDays, MapPin, UsersRound } from "lucide-react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import WishlistButton from "./WishlistButton";

export default function PackageCard({ tour }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative h-[190px] overflow-hidden bg-gold-pale nav:h-[170px]">
        <Photo name={tour.image} alt={tour.name} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="group-hover:scale-105" />
        <span className="absolute top-3 left-3 rounded-full bg-badge px-3 py-1 text-[11px] font-semibold text-[#4a3406]">{tour.badge}</span>
        <WishlistButton slug={tour.slug} name={tour.name} />
      </div>

      <div className="flex flex-1 flex-col px-4.5 pt-4 pb-4.5">
        <p className="flex items-center gap-1.5 text-xs font-medium text-gold-dark"><MapPin size={13} /> {tour.location}</p>
        <h3 className="mt-1 font-serif text-[22px] leading-tight font-medium">{tour.name}</h3>
        <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted">
          <span className="flex items-center gap-1.5"><CalendarDays size={14} className="text-gold" /> {tour.length}</span>
          <span className="flex items-center gap-1.5"><UsersRound size={14} className="text-gold" /> {tour.group}</span>
        </p>
        <p className="mt-2.5 mb-4 text-[13px] text-muted">{tour.summary}</p>

        <div className="mt-auto border-t border-line pt-3.5">
          <p className="text-[11.5px] text-muted">Starting from</p>
          <p className="font-serif text-[22px] leading-tight font-semibold">{tour.price}</p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <Button href={`/packages/${tour.slug}`} variant="ghost" size="sm">View Details</Button>
            <Button href={`/plan-trip?package=${tour.slug}`} size="sm">Enquire Now</Button>
          </div>
        </div>
      </div>
    </article>
  );
}
