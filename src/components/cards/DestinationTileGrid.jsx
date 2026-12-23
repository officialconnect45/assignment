import Reveal from "@/components/ui/Reveal";
import DestinationTile from "./DestinationTile";

export default function DestinationTileGrid({ places }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
      {places.map((place, index) => (
        <Reveal key={place.slug} delay={index * 0.07}>
          <DestinationTile place={place} />
        </Reveal>
      ))}
    </div>
  );
}
