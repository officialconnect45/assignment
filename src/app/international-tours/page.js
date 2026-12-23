import RegionPage from "@/components/sections/RegionPage";

export const metadata = { title: "International Tours" };

export default function InternationalToursPage() {
  return (
    <RegionPage
      region="international"
      name="International"
      hero={{ title: "International Escapes", text: "Island lagoons, Alpine trains and big-city lights, without the planning headache.", image: "maldives" }}
      intro={{
        lead: "Travelling abroad should feel exciting, not complicated. Good timing and smooth connections make all the difference.",
        text: "We line up flights, stays, transfers and sightseeing in the right order, and share a simple checklist for documents and visas.",
      }}
      placesText="Six places that work well for first trips and return visits."
      cta={{ title: "Ready to go further?", text: "Share your dates and wish list. We will plan the route and explain every cost." }}
    />
  );
}
