import RegionPage from "@/components/sections/RegionPage";

export const metadata = { title: "Domestic Tours" };

export default function DomesticToursPage() {
  return (
    <RegionPage
      region="domestic"
      name="Domestic"
      hero={{ title: "Discover Incredible India", text: "Mountain valleys, desert forts, still backwaters and sunny beaches, all planned at your pace.", image: "kashmir" }}
      intro={{
        lead: "One country, a hundred kinds of holiday. A houseboat in the north and a tea garden in the south can feel like two different worlds.",
        text: "We look after hotels, cars, permits and guides, and we keep driving days short. You choose how busy or how lazy each day should be.",
      }}
      placesText="The six regions our travellers ask for most."
      cta={{ title: "Plan your India trip with us", text: "Tell us your dates and what you enjoy. We will send back a plan and a clear price." }}
    />
  );
}
