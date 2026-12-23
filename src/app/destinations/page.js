import CtaBand from "@/components/sections/CtaBand";
import DestinationExplorer from "@/components/sections/DestinationExplorer";
import PageHero from "@/components/ui/PageHero";

export const metadata = { title: "Destinations" };

export default function DestinationsPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Destinations" }]} title="Destinations" text="Twelve places, half in India and half abroad. Each guide covers the best season, a sample route and things to do." image="bali" />
      <DestinationExplorer />
      <CtaBand
        title="Not sure where to go?"
        text="Give us your dates and budget. We will come back with a few places that fit."
        primary={{ href: "/plan-trip", label: "Plan Your Trip" }}
        secondary={{ href: "/experiences", label: "Browse experiences" }}
      />
    </>
  );
}
