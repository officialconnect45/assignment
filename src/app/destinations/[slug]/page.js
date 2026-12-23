import { Check, Clock, Sun, Tag, UsersRound } from "lucide-react";
import DestinationTileGrid from "@/components/cards/DestinationTileGrid";
import PackageGrid from "@/components/cards/PackageGrid";
import CtaBand from "@/components/sections/CtaBand";
import ReasonCards from "@/components/sections/ReasonCards";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import Timeline from "@/components/ui/Timeline";
import { site } from "@/data/site";
import { destinations, getDestination } from "@/data/destinations";
import { packages } from "@/data/packages";

// Build one static page for every destination and nothing else.
export const generateStaticParams = () => destinations.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const place = getDestination(slug);
  return { title: `${place.name} Tour Packages`, description: place.intro };
}

// These questions are the same everywhere, only the answers change.
const buildFaqs = (place) => [
  { question: `What is the best time to visit ${place.name}?`, answer: `${place.bestTime}. We can also suggest quieter weeks.` },
  { question: `How many days do I need for ${place.name}?`, answer: `${place.duration} is comfortable. We can stretch or shorten the route.` },
  { question: `Who will enjoy ${place.name}?`, answer: `${place.idealFor}. The plan is adjusted to your group.` },
  { question: `Can you customize a ${place.name} itinerary?`, answer: "Yes. The route on this page is only an example. Hotels, days and activities can all change." },
];

export default async function DestinationPage({ params }) {
  const { slug } = await params;
  const place = getDestination(slug);
  const tours = packages.filter((tour) => tour.destination === slug);
  const related = destinations.filter((other) => other.region === place.region && other.slug !== slug);
  const planLink = `/plan-trip?destination=${slug}`;

  const facts = [
    { icon: Sun, label: "Best time to visit", value: place.bestTime },
    { icon: Clock, label: "Suggested duration", value: place.duration },
    { icon: UsersRound, label: "Ideal for", value: place.idealFor },
    { icon: Tag, label: "Starting price", value: place.price ? `${place.price} onwards` : "On request" },
  ];

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Destinations", href: "/destinations" }, { label: place.name }]}
        eyebrow={place.tagline}
        title={`${place.name} Tour Packages`}
        text={place.intro}
        image={place.slug}
      >
        <Button href={planLink} arrow>Plan My {place.shortName ?? place.name} Trip</Button>
        <Button href={tours.length ? "#packages" : "#itinerary"} variant="ghost">{tours.length ? "See packages" : "See itinerary"}</Button>
      </PageHero>

      <Reveal className="wrap relative">
        <dl className="grid rounded-2xl bg-white shadow-card sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="border-line px-5.5 py-5 not-last:border-b sm:odd:border-r lg:border-b-0! lg:not-last:border-r">
              <dt className="flex items-center gap-2 text-xs text-muted"><Icon size={14} className="text-gold" /> {label}</dt>
              <dd className="mt-1.5 text-[13.5px] font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="font-serif text-[30px] leading-tight font-medium">Highlights</h2>
            <ul className="mt-4 divide-y divide-line border-b border-line">
              {place.highlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-4 py-4 font-serif text-lg"><Check size={17} className="shrink-0 text-gold" /> {highlight}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-[30px] leading-tight font-medium">Popular experiences</h2>
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {place.activities.map((activity) => (
                <div key={activity.title} className="rounded-xl border border-line bg-white p-4.5">
                  <h3 className="text-sm font-semibold">{activity.title}</h3>
                  <p className="mt-1 text-[13px] text-muted">{activity.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="itinerary" tinted>
        <div className="grid gap-9 lg:grid-cols-[380px_1fr] lg:gap-20">
          <Reveal>
            <h2 className="font-serif text-[clamp(26px,3.2vw,36px)] leading-tight font-medium">Recommended itinerary</h2>
            <p className="mt-3 mb-5 text-sm text-muted">One way to spend your days here. Your planner will match it to your dates, budget and pace.</p>
            <Button href={planLink}>Customize this route</Button>
          </Reveal>
          <Timeline days={place.itinerary} />
        </div>
      </Section>

      {tours.length > 0 && (
        <Section id="packages" title={`${place.name} packages`} text="Ready to book as they are, or change anything you like.">
          <PackageGrid tours={tours} />
        </Section>
      )}

      <Section tinted={tours.length > 0} title="Why travel with Tourkatha" text="The same care on every route." link={{ href: "/why-choose-us", label: "How we work" }}>
        <ReasonCards />
      </Section>

      <Section narrow title={`${place.name} FAQs`}>
        <Accordion items={buildFaqs(place)} openFirst />
      </Section>

      <Section title={place.region === "domestic" ? "More in India" : "More places abroad"} link={{ href: `/${place.region}-tours`, label: `All ${place.region} tours` }}>
        <DestinationTileGrid places={related} />
      </Section>

      <CtaBand
        title={`Plan your ${place.name} trip`}
        text="Send your dates and group size. We will reply with a daily plan and one clear price."
        primary={{ href: planLink, label: "Start planning" }}
        secondary={{ href: site.whatsappLink, label: "Ask on WhatsApp" }}
      />
    </>
  );
}
