import DestinationTileGrid from "@/components/cards/DestinationTileGrid";
import PackageGrid from "@/components/cards/PackageGrid";
import GuideCards from "@/components/home/GuideCards";
import Hero from "@/components/home/Hero";
import PersonalStory from "@/components/home/PersonalStory";
import CtaBand from "@/components/sections/CtaBand";
import ReasonCards from "@/components/sections/ReasonCards";
import ReviewSlider from "@/components/sections/ReviewSlider";
import Steps from "@/components/sections/Steps";
import Accordion from "@/components/ui/Accordion";
import Section from "@/components/ui/Section";
import { domesticDestinations, internationalDestinations } from "@/data/destinations";
import { homeFaqs } from "@/data/faqs";
import { packages } from "@/data/packages";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section title="Discover Incredible India" text="Peaks in the north, palms in the south and a new flavour at every stop." link={{ href: "/domestic-tours", label: "View all domestic tours" }}>
        <DestinationTileGrid places={domesticDestinations} />
      </Section>

      <Section title="International Escapes" text="Six favourite places abroad, each planned to suit you." link={{ href: "/international-tours", label: "View all international tours" }}>
        <DestinationTileGrid places={internationalDestinations} />
      </Section>

      <Section tinted title="Featured Tour Packages" text="Complete trips that are ready to go and easy to change." link={{ href: "/packages", label: "View all packages" }}>
        <PackageGrid tours={packages} />
      </Section>

      <Section title="Why Choose Tourkatha" text="Good planning, honest prices and people who pick up the phone." link={{ href: "/why-choose-us", label: "How we work" }}>
        <ReasonCards />
      </Section>

      <PersonalStory />

      <Section title="How It Works" text="Four simple steps from idea to airport.">
        <Steps />
      </Section>

      <Section tinted title="What Our Travelers Say" text="Sample stories from the road.">
        <ReviewSlider />
      </Section>

      <Section title="Travel Inspiration" text="Short guides on when to go, where to stay and what to see." link={{ href: "/destinations", label: "All destination guides" }}>
        <GuideCards />
      </Section>

      <Section narrow title="Frequently Asked Questions" text="The things people ask us most." link={{ href: "/faq", label: "All FAQs" }}>
        <Accordion items={homeFaqs} openFirst />
      </Section>

      <CtaBand
        title="Your next story starts here."
        text="Name a place, or just a feeling. We will help you turn it into a real plan."
        primary={{ href: "/plan-trip", label: "Plan Your Trip" }}
        secondary={{ href: "/contact", label: "Talk to us" }}
      />
    </>
  );
}
