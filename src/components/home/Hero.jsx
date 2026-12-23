"use client";

import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import TripSearch from "./TripSearch";

// The four text blocks appear one after another.
const container = { visible: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section className="relative bg-linear-to-b from-white to-cream">
      <div className="photo-fade relative h-60 overflow-hidden md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[60%]">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: "easeOut" }}>
          <Photo name="hero" alt="Traveller in a turquoise headscarf face to face with a camel in the desert" preload sizes="(min-width: 768px) 60vw, 100vw" className="object-[70%_center]" />
        </motion.div>
      </div>

      <motion.div className="wrap relative pt-4 pb-14 md:pt-18 md:pb-16" variants={container} initial="hidden" animate="visible">
        <motion.p variants={item} className="flex flex-wrap gap-x-3 text-[11.5px] font-medium tracking-[0.16em] text-gold-dark uppercase">
          <span>Explore</span> <span aria-hidden>+</span> <span>Discover</span> <span aria-hidden>+</span> <span>Create Stories</span>
        </motion.p>
        <motion.h1 variants={item} className="mt-4 font-serif text-[clamp(40px,5.2vw,68px)] leading-[1.05] tracking-[-0.01em]">
          Journeys That <br /> Become Stories
        </motion.h1>
        <motion.p variants={item} className="mt-5 max-w-[440px] text-[15.5px] text-body">
          Snowy peaks, quiet islands and everything between. We plan the trip around you, so all you bring home is the story.
        </motion.p>
        <motion.div variants={item} className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button href="/plan-trip" size="lg" arrow>Plan Your Trip</Button>
          <Button href="/destinations" size="lg" variant="ghost">Explore Destinations</Button>
        </motion.div>
        <motion.div variants={item} className="mt-9">
          <TripSearch />
        </motion.div>
      </motion.div>
    </section>
  );
}
