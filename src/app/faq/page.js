import CtaBand from "@/components/sections/CtaBand";
import FaqBrowser from "@/components/sections/FaqBrowser";
import PageHero from "@/components/ui/PageHero";

export const metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "FAQ" }]} title="Frequently asked questions" text="Pick a topic, or scroll through them all." />
      <FaqBrowser />
      <CtaBand
        title="Still have a question?"
        text="Ask us anything, even if you have not chosen a place yet."
        primary={{ href: "/plan-trip", label: "Plan Your Trip" }}
        secondary={{ href: "/contact", label: "Contact us" }}
      />
    </>
  );
}
