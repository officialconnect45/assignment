"use client";

import { useEffect, useState } from "react";

// Returns the id of the section currently near the top of the screen.
// Used by the FAQ page to highlight the matching sidebar link.
export default function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      // Only a thin strip in the upper part of the screen counts.
      { rootMargin: "-20% 0px -70% 0px" }
    );

    ids.forEach((id) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
