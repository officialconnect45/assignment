// Small lists of text that are reused on more than one page.

export const reasons = [
  { icon: "mountain", title: "Curated Experiences", text: "Places and stays picked by people who have been there.", detail: "Every hotel, guide and activity on our list is there for a reason. If something only looks good in photos, we leave it out." },
  { icon: "compass", title: "Personalized Itineraries", text: "A plan shaped by your dates, budget and pace.", detail: "We start with a blank page and your answers. You can keep editing the plan until it feels like your own trip." },
  { icon: "support", title: "Expert Support", text: "One planner to call before, during and after.", detail: "The person who plans your holiday is the same person who picks up the phone while you are travelling." },
  { icon: "shield", title: "Transparent Pricing", text: "A clear quote with nothing hidden inside it.", detail: "Your quote shows what is covered and what is not, line by line, so the final bill never surprises you." },
];

export const steps = [
  { title: "Tell us your plan", text: "Share the place, the dates, the people and the budget. Rough ideas are fine." },
  { title: "Get your personalized itinerary", text: "We send a daily plan with hotels, transport and one clear price." },
  { title: "Confirm your trip", text: "Change whatever you like. We book only after you approve it in writing." },
  { title: "Travel and create memories", text: "Pack your bags. Your planner stays one call away the whole time." },
];

export const stats = [
  { label: "Happy Travelers", value: 1000, suffix: "+" },
  { label: "Destinations", value: 50, suffix: "+" },
  { label: "Customer Rating", value: 4.9, suffix: "★", decimals: 1 },
];

// Made-up reviews for this demo.
export const reviews = [
  { name: "Asha & Karan", city: "Delhi", initials: "AK", text: "Our houseboat morning in Srinagar was the best part of the year. Every pickup was on time and nothing felt rushed." },
  { name: "Rohit Mehra", city: "Noida", initials: "RM", text: "We only had to show up. The villa, the boat and even the anniversary dinner were arranged before we landed." },
  { name: "Neha Kapoor", city: "Gurgaon", initials: "NK", text: "Six people, three cities and zero confusion. The train plan for our Europe trip worked perfectly." },
];

export const guides = [
  { slug: "kashmir", label: "Kashmir guide", title: "Snow, tulips or meadows: choosing your Kashmir season", text: "What the valley looks like month by month, plus a simple five-day route." },
  { slug: "maldives", label: "Maldives guide", title: "How to plan a Maldives honeymoon", text: "Picking an island, understanding transfers and finding the calmest weeks." },
  { slug: "rajasthan", label: "Rajasthan guide", title: "Your first loop through royal Rajasthan", text: "Four cities, one desert night and the order that saves the most driving." },
];

export const travelStyles = {
  domestic: [
    { title: "Honeymoon", text: "Houseboats, hill cottages and quiet beaches made for two.", places: ["kashmir", "kerala", "goa"] },
    { title: "Family Holidays", text: "Easy days, connected rooms and something for every age.", places: ["kashmir", "rajasthan", "kerala", "himachal-pradesh"] },
    { title: "Adventure", text: "Mountain passes, forest trails and river crossings.", places: ["himachal-pradesh", "northeast-india"] },
    { title: "Weekend Getaways", text: "Quick breaks that start after work on Friday.", places: ["rajasthan", "goa", "himachal-pradesh"] },
    { title: "Luxury Holidays", text: "Palace suites, spa retreats and private guides.", places: ["rajasthan", "kerala"] },
    { title: "Group Tours", text: "One coordinated plan for friends, family or teams.", places: ["kashmir", "rajasthan", "goa"] },
  ],
  international: [
    { title: "Honeymoon", text: "Island villas, city lights and time to yourselves.", places: ["maldives", "bali", "paris"] },
    { title: "Family Holidays", text: "Theme parks, gentle hikes and simple transfers.", places: ["dubai", "switzerland", "thailand"] },
    { title: "Adventure", text: "Volcano sunrises, reefs and jungle rivers.", places: ["bali", "thailand"] },
    { title: "Beach Holidays", text: "Warm water and soft sand at every budget.", places: ["maldives", "bali", "thailand"] },
    { title: "Luxury Holidays", text: "Overwater suites, fine dining and private tours.", places: ["dubai", "maldives", "switzerland"] },
    { title: "City Breaks", text: "Museums, markets and skyline views in a few days.", places: ["dubai", "paris"] },
  ],
};

export const tripFilters = [
  { value: "all", label: "All" },
  { value: "domestic", label: "Domestic" },
  { value: "international", label: "International" },
  { value: "honeymoon", label: "Honeymoon" },
  { value: "family", label: "Family" },
  { value: "adventure", label: "Adventure" },
  { value: "luxury", label: "Luxury" },
];

// True when a destination or package belongs in the chosen filter.
export const matchesFilter = (item, filter) =>
  filter === "all" || item.region === filter || item.tags.includes(filter);
