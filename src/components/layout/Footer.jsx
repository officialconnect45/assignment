import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { footerMenus, site } from "@/data/site";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import NewsletterForm from "@/components/forms/NewsletterForm";
import Logo from "./Logo";

const socialLinks = [
  { label: "Instagram", href: site.social.instagram, icon: <InstagramIcon /> },
  { label: "Facebook", href: site.social.facebook, icon: <FacebookIcon /> },
  { label: "YouTube", href: site.social.youtube, icon: <YoutubeIcon /> },
  { label: "WhatsApp", href: site.whatsappLink, icon: <MessageCircle size={16} strokeWidth={1.8} /> },
];

export default function Footer() {
  return (
    <footer className="bg-espresso text-[13px] text-[#d8ccb8]">
      <div className="wrap flex flex-col gap-6 border-b border-white/10 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-serif text-[26px] leading-tight text-white">Travel ideas, now and then</h2>
          <p className="mt-1.5">A short email with fresh places to go. Leave whenever you like.</p>
        </div>
        <NewsletterForm />
      </div>

      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-9 py-11 md:grid-cols-3 nav:grid-cols-[1.5fr_1fr_1fr_1fr_1.5fr]">
        <div className="col-span-2 md:col-span-3 nav:col-span-1">
          <div className="flex">
            <Logo />
          </div>
          <p className="mt-5 max-w-sm">Custom holidays in India and abroad, with stays, transport and sightseeing in one simple plan.</p>
          <ul className="mt-5 flex gap-2.5">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="grid size-9 place-items-center rounded-full border border-white/20 text-gold-light transition hover:border-gold hover:bg-gold hover:text-white"
                >
                  {social.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {footerMenus.map((menu) => (
          <nav key={menu.title} aria-label={menu.title}>
            <h3 className="mb-3.5 font-semibold text-white">{menu.title}</h3>
            <ul className="space-y-2">
              {menu.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-gold-light">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <address className="not-italic">
          <h3 className="mb-3.5 font-semibold text-white">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex gap-2.5"><MapPin size={15} className="mt-0.5 shrink-0 text-gold-light" /> {site.address}</li>
            <li className="flex gap-2.5"><Phone size={15} className="mt-0.5 shrink-0 text-gold-light" /> <a href={site.phoneLink} className="hover:text-gold-light">{site.phone}</a></li>
            <li className="flex gap-2.5"><Mail size={15} className="mt-0.5 shrink-0 text-gold-light" /> <a href={site.emailLink} className="hover:text-gold-light">{site.email}</a></li>
          </ul>
        </address>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 pb-24 text-xs md:flex-row md:justify-between md:pb-6">
          <p>Frontend assessment project. Not affiliated with tourkatha.com.</p>
          <p className="md:pr-32">Photos from Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}
