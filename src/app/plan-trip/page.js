import { Suspense } from "react";
import { Headphones, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import PlanTripForm, { PrefilledPlanTripForm } from "@/components/forms/PlanTripForm";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/data/site";

export const metadata = { title: "Plan Your Trip" };

const nextSteps = [
  { title: "We call you", text: "to hear what you have in mind." },
  { title: "You get an itinerary", text: "with stays, transport and a clear price." },
  { title: "You adjust it", text: "until it feels right, then confirm." },
];

export default function PlanTripPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Plan Your Trip" }]} title="Plan Your Trip" text="A few details are enough to begin. Only the fields marked with a star are required." />

      <div className="wrap grid items-start gap-10 py-10 md:pb-19 lg:grid-cols-[1fr_300px]">
        <div className="rounded-2xl bg-white p-5 shadow-card md:p-9">
          {/* The plain form is in the HTML; the prefilled one replaces it in the browser. */}
          <Suspense fallback={<PlanTripForm />}>
            <PrefilledPlanTripForm />
          </Suspense>
        </div>

        <aside>
          <h2 className="font-serif text-2xl font-medium">What happens next</h2>
          <ol className="mt-4 space-y-4">
            {nextSteps.map((step, index) => (
              <li key={step.title} className="flex gap-3 text-[13px]">
                <span className="grid size-7 shrink-0 place-items-center rounded-full border border-gold font-serif text-gold-dark">{index + 1}</span>
                <p className="text-muted"><strong className="block font-semibold text-ink">{step.title}</strong>{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 rounded-xl bg-white p-5 shadow-card">
            <h3 className="font-serif text-lg font-medium">Prefer to talk?</h3>
            <ul className="mt-3 space-y-3 text-[13px]">
              <li><a href={site.phoneLink} className="flex items-center gap-2.5 hover:text-gold-dark"><Phone size={15} className="text-gold" /> {site.phone}</a></li>
              <li><a href={site.whatsappLink} className="flex items-center gap-2.5 hover:text-gold-dark"><MessageCircle size={15} className="text-gold" /> WhatsApp us</a></li>
              <li><a href={site.emailLink} className="flex items-center gap-2.5 hover:text-gold-dark"><Mail size={15} className="text-gold" /> {site.email}</a></li>
            </ul>
          </div>

          <ul className="mt-5 space-y-2.5 text-[12.5px] text-muted">
            <li className="flex gap-2.5"><ShieldCheck size={16} className="shrink-0 text-gold" /> Clear prices with nothing hidden</li>
            <li className="flex gap-2.5"><Headphones size={16} className="shrink-0 text-gold" /> Help before, during and after your trip</li>
          </ul>
        </aside>
      </div>
    </>
  );
}
