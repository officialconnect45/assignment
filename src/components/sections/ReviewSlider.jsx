"use client";

import { useRef, useState } from "react";
import { reviews } from "@/data/content";

// Three columns on desktop. On phones it is a swipeable slider with dots.
export default function ReviewSlider() {
  const sliderRef = useRef(null);
  const [current, setCurrent] = useState(0);

  const updateCurrent = () => {
    const { scrollLeft, scrollWidth } = sliderRef.current;
    setCurrent(Math.round(scrollLeft / (scrollWidth / reviews.length)));
  };

  const goTo = (index) => {
    const slider = sliderRef.current;
    slider.scrollTo({ left: (slider.scrollWidth / reviews.length) * index, behavior: "smooth" });
  };

  return (
    <>
      <ul ref={sliderRef} onScroll={updateCurrent} className="-mx-2 flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto py-1 lg:overflow-visible">
        {reviews.map((review) => (
          <li key={review.name} className="w-full shrink-0 snap-center px-2 md:w-1/2 lg:w-1/3">
            <figure className="relative flex h-full gap-3.5 rounded-xl bg-white p-5.5 shadow-card">
              <span aria-hidden className="absolute top-2 right-4 font-serif text-[56px] leading-none text-gold-light">”</span>
              <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#d9bd84] to-gold text-[13px] font-semibold text-white">{review.initials}</span>
              <div className="flex flex-1 flex-col">
                <blockquote className="pr-6 text-[13px] text-body">“{review.text}”</blockquote>
                <figcaption className="mt-auto flex items-end justify-between pt-4">
                  <span>
                    <span className="block text-[13px] font-semibold">{review.name}</span>
                    <span className="text-xs text-muted">{review.city}</span>
                  </span>
                  <span role="img" aria-label="5 out of 5 stars" className="text-sm tracking-wider text-[#c8900f]">★★★★★</span>
                </figcaption>
              </div>
            </figure>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-center md:hidden">
        {reviews.map((review, index) => (
          <button key={review.name} type="button" onClick={() => goTo(index)} aria-label={`Show review ${index + 1}`} aria-current={current === index} className="p-2">
            <span className={`block h-2 rounded-full transition-all ${current === index ? "w-6 bg-gold" : "w-2 bg-gold-light"}`} />
          </button>
        ))}
      </div>
    </>
  );
}
