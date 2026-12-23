import { BedDouble, CalendarDays, Camera, Car, MapPin, MessageCircle, Sun, UsersRound } from "lucide-react";
import PackageGrid from "@/components/cards/PackageGrid";
import CtaBand from "@/components/sections/CtaBand";
import Accordion from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CheckList from "@/components/ui/CheckList";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import Timeline from "@/components/ui/Timeline";
import { getDestination } from "@/data/destinations";
import { getPackage, packages } from "@/data/packages";
import { site } from "@/data/site";

// Build one static page for every package and nothing else.
export const generateStaticParams = () => packages.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tour = getPackage(slug);
  return { title: tour.name, description: tour.overview };
}

const buildFaqs = (tour, place) => [
  { question: `How much does the ${tour.name} cost?`, answer: `It starts at ${tour.price} per adult. Dates, hotels and group size change the final price.` },
  { question: "Can I change this package?", answer: "Yes. Add a day, pick another hotel or swap an activity, and we will update the quote." },
  { question: `When is the best time to visit ${place.name}?`, answer: `${place.bestTime}.` },
];

// One block of the main column, with a line above it.
function Block({ title, children }) {
  return (
    <section className="border-line py-8 not-first:border-t first:pt-0">
      <Reveal>
        <h2 className="mb-4 font-serif text-[28px] leading-tight font-medium">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}

export default async function PackagePage({ params }) {
  const { slug } = await params;
  const tour = getPackage(slug);
  const place = getDestination(tour.destination);
  const enquireLink = `/plan-trip?package=${slug}`;

  const services = [
    { icon: BedDouble, title: "Hotels", text: tour.hotels },
    { icon: Car, title: "Transfers", text: tour.transfers },
    { icon: Camera, title: "Sightseeing", text: `${tour.sightseeing.join(", ")}.` },
  ];

  return (
    <>
      <div className="bg-linear-to-b from-white to-cream">
        <div className="wrap pt-7">
          <Breadcrumbs items={[{ label: "Packages", href: "/packages" }, { label: tour.name }]} />
          <div className="mt-4 mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-1.5 text-[13px] font-medium text-gold-dark"><MapPin size={14} /> {place.name}</p>
              <h1 className="mt-1 font-serif text-[clamp(32px,4.4vw,52px)] leading-[1.1]">{tour.name}</h1>
              <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted">
                <span className="flex items-center gap-1.5"><CalendarDays size={15} className="text-gold" /> {tour.length}</span>
                <span className="flex items-center gap-1.5"><UsersRound size={15} className="text-gold" /> {tour.group}</span>
                <span className="rounded-full bg-badge px-3 py-1 text-[11px] font-semibold text-[#4a3406]">{tour.badge}</span>
              </p>
            </div>
            <p className="text-xs text-muted md:text-right">
              Starting from
              <span className="block font-serif text-[34px] leading-tight font-semibold text-ink">{tour.price}</span>
              per adult
            </p>
          </div>

          <div className="grid items-end gap-2.5 md:grid-cols-[2fr_1fr]">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-gold-pale md:aspect-auto md:h-[430px]">
              <Photo name={tour.image} alt={tour.name} preload sizes="(min-width: 768px) 66vw, 100vw" />
            </div>
            <div className="relative hidden h-[210px] overflow-hidden rounded-xl bg-gold-pale md:block">
              <Photo name={place.slug} alt={place.name} sizes="33vw" />
            </div>
          </div>
        </div>
      </div>

      <div className="wrap grid gap-10 py-14 lg:grid-cols-[1fr_340px] lg:gap-14">
        <div>
          <Block title="Overview">
            <p className="font-serif text-xl leading-relaxed">{tour.overview}</p>
          </Block>

          <Block title="Day-by-day itinerary">
            <Timeline days={tour.itinerary} />
          </Block>

          <Block title="Hotels, transfers and sightseeing">
            <div className="grid gap-3.5 sm:grid-cols-3">
              {services.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-xl border border-line bg-white p-4.5">
                  <Icon size={20} className="text-gold" />
                  <h3 className="mt-2.5 text-sm font-semibold">{title}</h3>
                  <p className="mt-1 text-[13px] text-muted">{text}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block title="What is covered">
            <div className="grid gap-8 sm:grid-cols-2">
              <div><h3 className="mb-3 font-semibold">Inclusions</h3><CheckList items={tour.included} /></div>
              <div><h3 className="mb-3 font-semibold">Exclusions</h3><CheckList items={tour.excluded} excluded /></div>
            </div>
          </Block>

          <Block title="Questions about this package">
            <Accordion items={buildFaqs(tour, place)} />
          </Block>
        </div>

        <aside>
          <div className="rounded-2xl bg-white p-6 shadow-card lg:sticky lg:top-28">
            <p className="text-xs text-muted">Starting from</p>
            <p className="font-serif text-[28px] leading-tight font-semibold">{tour.price}</p>
            <ul className="mt-3 mb-5 divide-y divide-line text-[13px]">
              <li className="flex gap-2.5 py-2.5"><CalendarDays size={15} className="mt-0.5 shrink-0 text-gold" /> {tour.length}</li>
              <li className="flex gap-2.5 py-2.5"><UsersRound size={15} className="mt-0.5 shrink-0 text-gold" /> {tour.group}</li>
              <li className="flex gap-2.5 py-2.5"><Sun size={15} className="mt-0.5 shrink-0 text-gold" /> Best: {place.bestTime}</li>
            </ul>
            <Button href={enquireLink} className="w-full">Enquire About This Package</Button>
            <Button href={site.whatsappLink} variant="ghost" className="mt-3 w-full"><MessageCircle size={16} /> Ask on WhatsApp</Button>
            <p className="mt-4 text-center text-[12.5px] text-muted">Or call <a href={site.phoneLink} className="font-medium text-gold-dark">{site.phone}</a></p>
          </div>
        </aside>
      </div>

      <Section tinted title="Other packages" link={{ href: "/packages", label: "All packages" }}>
        <PackageGrid tours={packages.filter((other) => other.slug !== slug)} />
      </Section>

      <CtaBand
        title={`Make the ${tour.name} yours`}
        text="Send your dates and group size. We will check availability and confirm a price."
        primary={{ href: enquireLink, label: "Enquire Now" }}
        secondary={{ href: `/destinations/${place.slug}`, label: `Explore ${place.name}` }}
      />
    </>
  );
}
