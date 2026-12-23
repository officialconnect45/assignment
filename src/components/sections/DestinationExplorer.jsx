"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import DestinationCard from "@/components/cards/DestinationCard";
import Button from "@/components/ui/Button";
import FilterChips from "@/components/ui/FilterChips";
import { matchesFilter, tripFilters } from "@/data/content";
import { destinations } from "@/data/destinations";

const groups = [
  { region: "domestic", title: "Domestic destinations", text: "Six regions of India, from the Himalaya to the coast." },
  { region: "international", title: "International destinations", text: "Islands, mountains and cities worth the flight." },
];

// Filterable list of all destinations, split into India and abroad.
export default function DestinationExplorer() {
  const [filter, setFilter] = useState("all");
  const matches = destinations.filter((place) => matchesFilter(place, filter));

  return (
    <div className="wrap py-10 md:py-14">
      <FilterChips options={tripFilters} value={filter} onChange={setFilter} />

      {groups.map((group) => {
        const places = matches.filter((place) => place.region === group.region);
        if (places.length === 0) return null;

        return (
          <section key={group.region} id={group.region} className="mb-14 scroll-mt-28 last:mb-0">
            <h2 className="font-serif text-[clamp(26px,3.2vw,36px)] leading-tight font-medium">{group.title}</h2>
            <p className="mt-2 mb-7 text-sm text-muted">{group.text}</p>

            <div className="grid gap-5.5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {places.map((place) => (
                  <motion.div key={place.slug} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}>
                    <DestinationCard place={place} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>
        );
      })}

      {matches.length === 0 && (
        <div className="py-10 text-center">
          <p className="mb-4 text-muted">Nothing here yet for this filter.</p>
          <Button variant="ghost" onClick={() => setFilter("all")}>Show all destinations</Button>
        </div>
      )}
    </div>
  );
}
