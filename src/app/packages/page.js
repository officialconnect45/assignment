import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import CtaBand from "@/components/sections/CtaBand";
import PackageExplorer from "@/components/sections/PackageExplorer";
import Steps from "@/components/sections/Steps";
import { destinations } from "@/data/destinations";

export const metadata = { title: "Tour Packages" };

export default function PackagesPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Tour Packages" }]} title="Tour Packages" text="Complete trips with a clear starting price. Book one as it is or shape it into your own." image="package-maldives" />
      <PackageExplorer />

      <Section tinted title="Custom packages for every destination" text="Can't see the place you want above? We plan all twelve to order.">
        <Reveal>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {destinations.map((place) => (
              <li key={place.slug} className="flex items-center justify-between gap-4 border-b border-gold-light/60 py-3.5">
                <div>
                  <p className="font-serif text-lg leading-snug font-medium">{place.name}</p>
                  <p className="text-xs text-muted">{place.duration}{place.price && `, from ${place.price}`}</p>
                </div>
                <Button href={`/plan-trip?destination=${place.slug}`} variant="ghost" size="sm">Plan trip</Button>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section title="How booking works" text="From first message to confirmed trip.">
        <Steps />
      </Section>

      <CtaBand
        title="Want a package built around you?"
        text="Tell us the place, the dates and the budget. We will do the rest."
        primary={{ href: "/plan-trip", label: "Plan Your Trip" }}
        secondary={{ href: "/contact", label: "Talk to a planner" }}
      />
    </>
  );
}
