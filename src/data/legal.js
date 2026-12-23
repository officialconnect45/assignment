// Sample policy text for the four legal pages. The key is the page URL.
export const legalPages = {
  privacy: {
    title: "Privacy Policy",
    intro: "This sample policy explains how a travel website like this one would handle personal details.",
    sections: [
      { title: "What we collect", text: "Only what you type into a form: your name, contact details and trip preferences. In this demo the forms do not send anything to a server." },
      { title: "How it is used", text: "A real enquiry would be used to plan your trip and to contact you about it, and for nothing else." },
      { title: "Saved on your device", text: "When you tap the heart on a package, your choice is stored in your own browser. Clearing browser data removes it." },
      { title: "Sharing", text: "Hotels, airlines and local operators would receive only the details they need to deliver a booking." },
      { title: "Your choices", text: "You can ask to see, correct or delete your information at any time by using the contact page." },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "Sample terms that show how the page looks with realistic content.",
    sections: [
      { title: "Quotes and prices", text: "Website prices are starting points. A written quote confirms the final amount for your dates and group." },
      { title: "Confirming a booking", text: "A booking begins once you approve the itinerary in writing and the agreed advance is received." },
      { title: "Travel documents", text: "Travellers are responsible for carrying valid identification, passports and visas." },
      { title: "Changes on the road", text: "Weather, road closures or local rules may require a change of plan. We will offer the closest alternative." },
      { title: "Third-party services", text: "Hotels, airlines and activity operators have their own rules, which also apply to your trip." },
    ],
  },
  "cancellation-policy": {
    title: "Cancellation Policy",
    intro: "Sample guidance on how cancellations work for custom trips.",
    sections: [
      { title: "How to cancel", text: "Write to your planner with your booking name and travel dates. The date we receive the message is the cancellation date." },
      { title: "Charges", text: "Charges depend on the hotels, airlines and services in your plan. The exact terms are listed in your quote." },
      { title: "Changing dates instead", text: "Moving a trip is often cheaper than cancelling it. Ask us to compare both options first." },
      { title: "If we need to cancel", text: "If a trip cannot run, you may choose new dates, a different trip or a refund of the amount we can recover." },
    ],
  },
  "refund-policy": {
    title: "Refund Policy",
    intro: "Sample guidance on when and how refunds are made.",
    sections: [
      { title: "When refunds apply", text: "Any refundable amount is worked out after hotels, airlines and operators confirm their own charges." },
      { title: "How you receive it", text: "Refunds go back to the original payment method." },
      { title: "Timing", text: "Your planner shares an expected date in writing and updates you if a supplier takes longer." },
      { title: "Unused services", text: "Activities or nights skipped by choice during the trip are usually not refundable." },
    ],
  },
};
