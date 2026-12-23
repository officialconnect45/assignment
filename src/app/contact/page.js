import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";

export const metadata = { title: "Contact" };

const contactCards = [
  { icon: Phone, label: "Call", value: site.phone, href: site.phoneLink },
  { icon: Mail, label: "Email", value: site.email, href: site.emailLink },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: site.whatsappLink },
  { icon: MapPin, label: "Visit", value: site.address, href: site.mapLink },
];

export default function ContactPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Contact" }]} title="Contact us" text="Call, write or drop by. We are happy to help you plan." />

      <div className="wrap py-10 md:pb-19">
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {contactCards.map(({ icon: Icon, label, value, href }, index) => (
            <Reveal key={label} delay={index * 0.07}>
              <a href={href} className="block h-full rounded-xl bg-white p-4.5 shadow-card transition hover:-translate-y-1 hover:shadow-card-hover md:p-5.5">
                <Icon size={20} className="text-gold" />
                <h2 className="mt-3.5 text-[13px] text-muted">{label}</h2>
                <p className="text-[13.5px] font-medium wrap-anywhere">{value}</p>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl bg-white p-5 shadow-card md:p-9">
            <ContactForm />
          </div>
          <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-sand">
            <iframe src={site.mapEmbed} title="Map of Greater Noida" loading="lazy" className="absolute inset-0 size-full" />
            <Button href={site.mapLink} target="_blank" rel="noreferrer" variant="ghost" size="sm" className="absolute bottom-7 left-3 bg-white">Open in Google Maps</Button>
          </div>
        </div>
      </div>
    </>
  );
}
