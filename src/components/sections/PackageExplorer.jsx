"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import PackageCard from "@/components/cards/PackageCard";
import Button from "@/components/ui/Button";
import FilterChips from "@/components/ui/FilterChips";
import { matchesFilter, tripFilters } from "@/data/content";
import { packages } from "@/data/packages";

export default function PackageExplorer() {
  const [filter, setFilter] = useState("all");
  const matches = packages.filter((tour) => matchesFilter(tour, filter));

  return (
    <section aria-label="Featured packages" className="wrap py-10 md:py-14">
      <FilterChips options={tripFilters} value={filter} onChange={setFilter} />

      <div className="grid gap-5.5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {matches.map((tour) => (
            <motion.div key={tour.slug} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}>
              <PackageCard tour={tour} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {matches.length === 0 && (
        <div className="py-10 text-center">
          <p className="mb-4 text-muted">No ready-made package fits this filter, but we can build one.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/plan-trip">Request a custom package</Button>
            <Button variant="ghost" onClick={() => setFilter("all")}>Show all packages</Button>
          </div>
        </div>
      )}
    </section>
  );
}
