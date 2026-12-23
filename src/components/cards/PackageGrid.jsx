import Reveal from "@/components/ui/Reveal";
import PackageCard from "./PackageCard";

export default function PackageGrid({ tours }) {
  return (
    <div className="grid gap-5.5 sm:grid-cols-2 lg:grid-cols-3">
      {tours.map((tour, index) => (
        <Reveal key={tour.slug} delay={index * 0.1}>
          <PackageCard tour={tour} />
        </Reveal>
      ))}
    </div>
  );
}
