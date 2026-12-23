import CtaBand from "@/components/sections/CtaBand";
import ReviewSlider from "@/components/sections/ReviewSlider";
import Steps from "@/components/sections/Steps";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { reasons } from "@/data/content";

export const metadata = { title: "Why Choose Us" };

const services = [
  { title: "Personal attention", text: "One planner who remembers your group and your preferences." },
  { title: "Flexible planning", text: "Change a day or a hotel and get a fresh plan and price." },
  { title: "Hotel selection", text: "Stays matched to your budget, your style and your route." },
  { title: "Transfers", text: "Cars, trains and boats that connect without long waits." },
  { title: "Local experiences", text: "Camps, houseboats and guides chosen for the season." },
  { title: "Before you go", text: "Documents, packing notes and final timings in one place." },
  { title: "While you travel", text: "A number to call when plans need to change." },
  { title: "After you return", text: "A quick check-in and help with anything left to settle." },
];

export default function WhyChooseUsPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Why Choose Us" }]} title="Why choose Tourkatha" text="Four promises, and what each one means once you start planning." image="package-switzerland" />

      <Section>
        <div className="divide-y divide-line">
          {reasons.map((reason) => (
            <Reveal key={reason.title} className="grid gap-2 py-7 first:pt-0 last:pb-0 md:grid-cols-[1fr_1.4fr] md:gap-10">
              <h2 className="font-serif text-[26px] leading-tight font-medium">{reason.title}</h2>
              <p className="text-body">{reason.detail}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tinted title="What is taken care of" text="The small jobs that make a trip feel easy.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={(index % 4) * 0.07}>
              <div className="h-full rounded-xl bg-white p-5 shadow-card">
                <h3 className="text-[15px] font-semibold">{service.title}</h3>
                <p className="mt-1.5 text-[13px] text-muted">{service.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="How it works" text="Four simple steps from idea to airport.">
        <Steps />
      </Section>

      <Section tinted title="What our travelers say" text="Sample stories from the road.">
        <ReviewSlider />
      </Section>

      <CtaBand
        title="See it for yourself"
        text="Send one enquiry and see how your plan takes shape."
        primary={{ href: "/plan-trip", label: "Plan Your Trip" }}
        secondary={{ href: "/faq", label: "Read FAQs" }}
      />
    </>
  );
}
