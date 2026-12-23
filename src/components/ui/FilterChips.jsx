"use client";

import { motion } from "motion/react";

export default function FilterChips({ options, value, onChange }) {
  return (
    <div role="group" aria-label="Filter trips" className="mb-8 flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = option.value === value;

        return (
          <motion.button
            key={option.value}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(option.value)}
            aria-pressed={selected}
            className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${selected ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-gold hover:text-gold-dark"}`}
          >
            {option.label}
          </motion.button>
        );
      })}
    </div>
  );
}
