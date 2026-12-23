// Company details and menus. Phone and email are placeholders on purpose,
// so nobody testing this demo contacts the real business.
import { domesticDestinations, internationalDestinations } from "./destinations";
import { packages } from "./packages";

export const site = {
  name: "Tourkatha",
  phone: "+91 00000 00000",
  phoneLink: "tel:+910000000000",
  whatsappLink: "https://wa.me/910000000000",
  email: "hello@example.com",
  emailLink: "mailto:hello@example.com",
  address: "Greater Noida, Uttar Pradesh, India",
  mapEmbed: "https://www.google.com/maps?q=Greater+Noida,+Uttar+Pradesh&z=12&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Greater+Noida",
  social: {
    instagram: "https://instagram.com/tourkatha",
    facebook: "https://facebook.com/tourkatha",
    youtube: "https://youtube.com/@tourkatha",
  },
};

const toMenuItem = (place) => ({
  label: place.name,
  note: place.tagline,
  href: `/destinations/${place.slug}`,
});

// "children" turns a menu item into a dropdown.
export const mainMenu = [
  { label: "Home", href: "/" },
  {
    label: "Domestic Tours",
    href: "/domestic-tours",
    children: domesticDestinations.map(toMenuItem),
    allLabel: "All domestic tours",
  },
  {
    label: "International Tours",
    href: "/international-tours",
    children: internationalDestinations.map(toMenuItem),
    allLabel: "All international tours",
  },
  {
    label: "Destinations",
    href: "/destinations",
    children: [
      { label: "Domestic", note: "Six regions across India", href: "/destinations#domestic" },
      { label: "International", note: "Six places abroad", href: "/destinations#international" },
    ],
    allLabel: "All destinations",
  },
  {
    label: "Packages",
    href: "/packages",
    children: packages.map((tour) => ({
      label: tour.name,
      note: tour.length,
      href: `/packages/${tour.slug}`,
    })),
    allLabel: "All packages",
  },
  { label: "Experiences", href: "/experiences" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerMenus = [
  {
    title: "Explore",
    links: [
      { label: "Domestic Tours", href: "/domestic-tours" },
      { label: "International Tours", href: "/international-tours" },
      { label: "Destinations", href: "/destinations" },
      { label: "Packages", href: "/packages" },
      { label: "Experiences", href: "/experiences" },
      { label: "Plan Your Trip", href: "/plan-trip" },
    ],
  },
  {
    title: "Popular Destinations",
    links: ["Kashmir", "Rajasthan", "Kerala", "Maldives", "Dubai", "Switzerland"].map((name) => ({
      label: name,
      href: `/destinations/${name.toLowerCase()}`,
    })),
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Why Choose Us", href: "/why-choose-us" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Cancellation Policy", href: "/cancellation-policy" },
      { label: "Refund Policy", href: "/refund-policy" },
    ],
  },
];
