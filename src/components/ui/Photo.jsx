"use client";

import { useState } from "react";
import Image from "next/image";
import useInView from "@/hooks/useInView";

// Fills its parent with a photo from public/images.
// The file is requested only when the photo is close to the screen.
// Pass "preload" for the main photo at the top of a page to skip the wait.
export default function Photo({ name, alt, sizes = "100vw", preload = false, className = "" }) {
  const [ref, inView] = useInView("300px");
  const [loaded, setLoaded] = useState(false);

  return (
    <span ref={ref} className="absolute inset-0 block">
      {(preload || inView) && (
        <Image
          src={`/images/${name}`}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          loading={preload ? undefined : "eager"}
          fetchPriority={preload ? "high" : undefined}
          onLoad={() => setLoaded(true)}
          className={`object-cover transition duration-700 ${
            preload || loaded ? "opacity-100" : "opacity-0"
          } ${className}`}
        />
      )}
    </span>
  );
}
