"use client";

import { useEffect, useRef } from "react";
import { animate } from "motion/react";
import { stats } from "@/data/content";
import useInView from "@/hooks/useInView";

// Counts up from zero the first time it is seen.
function Counter({ value, decimals = 0 }) {
  const [wrapperRef, inView] = useInView();
  const numberRef = useRef(null);

  useEffect(() => {
    if (!inView) return;
    // Writing to the element directly avoids re-rendering React on every frame.
    const counter = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => {
        numberRef.current.textContent = latest.toFixed(decimals);
      },
    });
    return () => counter.stop();
  }, [inView, value, decimals]);

  return (
    <span ref={wrapperRef}>
      <span ref={numberRef}>{value.toFixed(decimals)}</span>
    </span>
  );
}

export default function Stats({ className = "" }) {
  return (
    <dl className={`flex max-w-[470px] divide-x divide-line ${className}`}>
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-1 flex-col-reverse px-3 first:pl-0 sm:px-5">
          <dt className="text-xs text-muted">{stat.label}</dt>
          <dd className="font-serif text-[clamp(24px,3vw,32px)] leading-tight">
            <Counter value={stat.value} decimals={stat.decimals} />
            <span className={stat.suffix === "★" ? "ml-1 text-[#c8900f]" : ""}>{stat.suffix}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
