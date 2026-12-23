import { ArrowRight } from "lucide-react";
import Link from "next/link";
import DestinationCard from "@/components/cards/DestinationCard";
import PackageGrid from "@/components/cards/PackageGrid";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import PlaceChips from "@/components/ui/PlaceChips";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { travelStyles } from "@/data/content";
import { destinations } from "@/data/destinations";
import { getFaqs } from "@/data/faqs";
import { packages } from "@/data/packages";
import CtaBand from "./CtaBand";

// Shared layout of the Domestic Tours and International Tours pages.
// Each page only passes its own text.
export default function RegionPage({ region, name, hero, intro, placesText, cta }) {
  const places = destinations.filter((place) => place.region === region);
  const tours = packages.filter((tour) => tour.region === region);

  return (
    <>
      <PageHero breadcrumbs={[{ label: `${name} Tours` }]} {...hero}>
        <Button href={`/plan-trip?type=${region}`} arrow>Plan My Trip</Button>
        <Button href="#destinations" variant="ghost">See destinations</Button>
      </PageHero>

      <Section>
        <Reveal className="grid gap-6 md:grid-cols-2 md:gap-12">
          <p className="font-serif text-xl leading-relaxed">{intro.lead}</p>
          <p className="text-sm text-muted">{intro.text}</p>
        </Reveal>
      </Section>

      <Section id="destinations" title={`${name} destinations`} text={placesText}>
        <div className="grid gap-5.5 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place, index) => (
            <Reveal key={place.slug} delay={(index % 3) * 0.1}>
              <DestinationCard place={place} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tinted title={`Popular ${name.toLowerCase()} packages`} text="A head start on planning. Everything can still be changed." link={{ href: "/packages", label: "All packages" }}>
        <PackageGrid tours={tours} />
      </Section>

      <Section title="Travel by style" text="Start with the mood of the trip and we will suggest the map.">
        <div className="grid gap-4.5 sm:grid-cols-2 lg:grid-cols-3">
          {travelStyles[region].map((style, index) => (
            <Reveal key={style.title} delay={(index % 3) * 0.08}>
              <div className="flex h-full flex-col rounded-xl border border-line bg-white p-5.5">
                <h3 className="font-serif text-xl font-medium">{style.title}</h3>
                <p className="mt-1.5 mb-4 text-[13.5px] text-muted">{style.text}</p>
                <PlaceChips slugs={style.places} />
                <Link href={`/plan-trip?type=${region}`} className="mt-auto flex items-center gap-1.5 pt-5 text-[13px] font-medium text-gold-dark hover:underline">
                  Plan this kind of trip <ArrowRight size={14} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tinted narrow title={`${name} travel questions`} link={{ href: "/faq", label: "All FAQs" }}>
        <Accordion items={getFaqs(region)} />
      </Section>

      <CtaBand {...cta} primary={{ href: `/plan-trip?type=${region}`, label: "Plan Your Trip" }} secondary={{ href: "/destinations", label: "Explore all destinations" }} />
    </>
  );
}
