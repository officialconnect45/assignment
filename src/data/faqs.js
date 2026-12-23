// Questions grouped by topic. The FAQ page shows all groups,
// other pages pick the groups they need with getFaqs().
export const faqGroups = [
  {
    id: "general",
    title: "General travel questions",
    items: [
      { question: "What is Tourkatha?", answer: "A travel planning company that builds custom holidays in India and abroad. You tell us the idea and we turn it into a complete trip." },
      { question: "Does Tourkatha offer personalized itineraries?", answer: "Yes, every plan is made for the people travelling. Hotels, transport and daily activities can all be changed." },
      { question: "Where are you located?", answer: "Our planning team works from Greater Noida, Uttar Pradesh. The contact page has a map and all the ways to reach us." },
      { question: "Do I need to visit your office to plan a trip?", answer: "Not at all. Most trips are planned over the phone, on chat or by email." },
    ],
  },
  {
    id: "domestic",
    title: "Domestic tours",
    items: [
      { question: "How much does a Kashmir tour package cost?", answer: "Our five-day Kashmir package starts at ₹24,999 per adult. Season, hotel type and group size change the final figure." },
      { question: "Which destinations in India do you cover?", answer: "Kashmir, Rajasthan, Kerala, Goa, Himachal Pradesh and the Northeast. Ask us if you have somewhere else in mind." },
      { question: "When should I visit Rajasthan, Kerala or Goa?", answer: "The cooler months work best for all three. Aim for October to March, with November to February being ideal for Goa." },
      { question: "Do you arrange permits for Northeast India?", answer: "Yes. Where a permit is needed we apply on your behalf and tell you which documents to send." },
    ],
  },
  {
    id: "international",
    title: "International tours",
    items: [
      { question: "Which countries do you plan trips to?", answer: "Our regular routes cover Dubai, the Maldives, Bali, Switzerland, Paris and Thailand." },
      { question: "Do you help with visas?", answer: "We share a document checklist and guide you through the application. The final decision is always made by the embassy." },
      { question: "Can I combine Paris and Switzerland?", answer: "Yes, they are only a few hours apart by train, so they fit well in one trip of eight to ten days." },
    ],
  },
  {
    id: "bookings",
    title: "Bookings and payments",
    items: [
      { question: "How do I book a trip?", answer: "Send an enquiry, review the plan we prepare and confirm it in writing. We make the bookings after that." },
      { question: "Are there any hidden costs?", answer: "No. The quote lists what is covered and what is extra before you pay anything." },
      { question: "Are the prices on the website final?", answer: "They are starting prices. Your quote will reflect your dates, hotels and number of travellers." },
    ],
  },
  {
    id: "hotels",
    title: "Hotels",
    items: [
      { question: "Can I choose my hotel category?", answer: "Yes, from comfortable 3-star stays to luxury resorts. You can also mix categories within one trip." },
      { question: "Do you offer houseboats and heritage hotels?", answer: "Yes. Houseboats are available in Kashmir and Kerala, and heritage hotels are popular in Rajasthan." },
    ],
  },
  {
    id: "cancellations",
    title: "Cancellations",
    items: [
      { question: "What is your cancellation policy?", answer: "It depends on the hotels and airlines in your plan. We send the exact terms with your quote." },
      { question: "Can I change my dates after booking?", answer: "Often, yes. Tell your planner early and we will check availability and any price difference." },
    ],
  },
  {
    id: "custom",
    title: "Custom itineraries",
    items: [
      { question: "Can I change a featured package?", answer: "Yes. Add days, swap hotels or remove activities. Packages are only a starting point." },
      { question: "What happens after I send an enquiry?", answer: "A planner calls to understand what you want, then sends a first draft of the itinerary with a price." },
    ],
  },
  {
    id: "support",
    title: "Travel support",
    items: [
      { question: "Will I have support during my trip?", answer: "Yes. The planner who arranged your trip stays available by phone and chat until you are home." },
      { question: "What if something changes on the way?", answer: "Call us first. We will rearrange transport or hotels and keep you updated." },
    ],
  },
];

export const getFaqs = (groupId) => faqGroups.find((group) => group.id === groupId).items;

// The home page shows a short mix from different groups.
export const homeFaqs = [...getFaqs("general").slice(0, 4), getFaqs("domestic")[0], getFaqs("bookings")[1]];
