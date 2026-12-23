"use client";

import { motion } from "motion/react";
import { Heart } from "lucide-react";
import useWishlist from "@/hooks/useWishlist";

export default function WishlistButton({ slug, name }) {
  const { isSaved, toggle } = useWishlist(slug);

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.8 }}
      aria-pressed={isSaved}
      aria-label={`Save ${name}`}
      className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-black/30 text-white transition-colors hover:bg-black/50"
    >
      <Heart size={16} className={isSaved ? "fill-red-500 text-red-500" : ""} />
    </motion.button>
  );
}
