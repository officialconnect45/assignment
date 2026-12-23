"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Turns on Lenis smooth scrolling for the whole site.
// Lenis switches itself off for visitors who prefer reduced motion,
// and MotionConfig makes our Motion animations respect that setting too.
export default function SmoothScroll({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      stopInertiaOnNavigate: true,
      anchors: true, // "scroll-mt" classes keep headings clear of the sticky header
    });

    return () => lenis.destroy();
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
