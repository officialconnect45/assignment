"use client";

import { motion } from "motion/react";
import useInView from "@/hooks/useInView";

// Fades content up the first time it is scrolled into view.
export default function Reveal({ children, className, delay = 0 }) {
  const [ref, inView] = useInView("-60px");

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
