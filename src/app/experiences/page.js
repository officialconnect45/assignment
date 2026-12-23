import CtaBand from "@/components/sections/CtaBand";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import Photo from "@/components/ui/Photo";
import PlaceChips from "@/components/ui/PlaceChips";
import Reveal from "@/components/ui/Reveal";
import { experiences } from "@/data/experiences";

export const metadata = { title: "Experiences" };

export default function ExperiencesPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Experiences" }]} title="Experiences" text="Pick the feeling first and the place second. Each style below links to the destinations that suit it." image="story">
        {experiences.map((experience) => (
          <a key={experience.slug} href={`#${experience.slug}`} className="-mr-1 rounded-full border border-line bg-white px-3.5 py-1.5 text-[12.5px] transition-colors hover:border-gold hover:text-gold-dark">
            {experience.name}
          </a>
        ))}
      </PageHero>

      <div className="wrap space-y-14 py-14 md:space-y-20 md:py-19">
        {experiences.map((experience) => (
          // Every second row places its photo on the right.
          <section key={experience.slug} id={experience.slug} className="group scroll-mt-28">
            <Reveal className="grid items-center gap-7 md:grid-cols-2 md:gap-14">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-gold-pale md:group-even:order-2">
                <Photo name={experience.image} alt={experience.name} sizes="(min-width: 768px) 50vw, 100vw" />
              </div>
              <div>
                <h2 className="font-serif text-[clamp(26px,3.2vw,36px)] leading-tight font-medium">{experience.name}</h2>
                <p className="mt-3 max-w-[460px] text-muted">{experience.text}</p>
                <p className="mt-5 mb-2 text-xs text-muted">Suits</p>
                <PlaceChips slugs={experience.places} />
                <Button href="/plan-trip" arrow className="mt-6">Plan this trip</Button>
              </div>
            </Reveal>
          </section>
        ))}
      </div>

      <CtaBand
        title="Mix and match"
        text="A bit of beach, a bit of culture? Tell us the blend and we will plan around it."
        primary={{ href: "/plan-trip", label: "Plan Your Trip" }}
        secondary={{ href: "/destinations", label: "Browse destinations" }}
      />
    </>
  );
}
