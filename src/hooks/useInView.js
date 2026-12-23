"use client";

import { useEffect, useRef, useState } from "react";

// Tells a component when it enters the screen, using the browser's
// Intersection Observer API. It fires once and then stops watching.
// "margin" makes the trigger area bigger (300px) or smaller (-60px).
export default function useInView(margin = "0px") {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: margin }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [margin]);

  return [ref, inView];
}
