import { Mail, MapPin, Phone } from "lucide-react";
import CtaBand from "@/components/sections/CtaBand";
import ReviewSlider from "@/components/sections/ReviewSlider";
import Stats from "@/components/sections/Stats";
import Steps from "@/components/sections/Steps";
import CheckList from "@/components/ui/CheckList";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { site } from "@/data/site";

export const metadata = { title: "About Us" };

const story = [
  { title: "Who we are", text: "A small group of planners who love maps, train timetables and good food. We design trips in India and to a handful of places abroad that we know well." },
  { title: "Our story", text: "In Hindi, katha means a story. The name is a reminder of what people really bring home: the wrong turn that led to a great lunch, or the morning the clouds finally moved." },
  { title: "Our mission", text: "Make a personal holiday as easy to arrange as an ordinary one, with one conversation, one plan and one fair price." },
];

const values = [
  { title: "People before places", text: "We ask who is going and why before we open a map." },
  { title: "Less, but better", text: "Two great stops beat five rushed ones, so we leave gaps in the day." },
  { title: "Plain language", text: "What you pay for is written clearly, with no small print to decode." },
  { title: "Local know-how", text: "Road times, festival dates and the quiet side of the beach." },
];

const promises = [
  "A written plan and price before you pay",
  "Hotels that match the category you asked for",
  "A real person to call at every stage",
  "Your details used only for your trip",
];

export default function AboutPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "About Us" }]} title="Every trip is a story" text="We plan personal holidays across India and the world, one traveller at a time." image="hero" />

      <Section>
        <div className="grid gap-10 md:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="font-serif text-[clamp(64px,9vw,104px)] leading-[0.95]">Tour<span className="block text-gold">katha</span></p>
            <p className="mt-4 text-[13px] text-muted"><em className="font-serif text-base text-ink">katha</em>, the Hindi word for a story</p>
          </Reveal>
          <div className="space-y-7">
            {story.map((part) => (
              <Reveal key={part.title}>
                <h2 className="font-serif text-2xl font-medium">{part.title}</h2>
                <p className="mt-2 text-body">{part.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section tinted title="Our travel philosophy" text="Four ideas behind every plan.">
        <div className="grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 0.08} className="border-t-2 border-gold pt-4">
              <h3 className="font-serif text-xl font-medium">{value.title}</h3>
              <p className="mt-1.5 text-[13.5px] text-muted">{value.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Our approach" text="The same four steps, whether you travel for three days or three weeks.">
        <Steps />
      </Section>

      <Section tinted>
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <h2 className="mb-5 font-serif text-[30px] leading-tight font-medium">Our commitment to you</h2>
            <CheckList items={promises} />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mb-5 font-serif text-[30px] leading-tight font-medium">Talk to real people</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2.5"><MapPin size={16} className="mt-1 text-gold" /> {site.address}</li>
              <li className="flex gap-2.5"><Phone size={16} className="mt-1 text-gold" /> <a href={site.phoneLink} className="hover:text-gold-dark">{site.phone}</a></li>
              <li className="flex gap-2.5"><Mail size={16} className="mt-1 text-gold" /> <a href={site.emailLink} className="hover:text-gold-dark">{site.email}</a></li>
            </ul>
            <Stats className="mt-8" />
          </Reveal>
        </div>
      </Section>

      <Section title="What our travelers say" text="Sample stories from the road.">
        <ReviewSlider />
      </Section>

      <CtaBand
        title="Let's plan your story"
        text="Tell us where and when. We will take care of the how."
        primary={{ href: "/plan-trip", label: "Plan Your Trip" }}
        secondary={{ href: "/contact", label: "Contact us" }}
      />
    </>
  );
}
