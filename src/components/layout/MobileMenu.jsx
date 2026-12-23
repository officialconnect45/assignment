"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { mainMenu } from "@/data/site";

export default function MobileMenu({ open, onClose, isActive }) {
  const [openGroup, setOpenGroup] = useState(null);

  // Stop the page behind the menu from scrolling, and close it with Escape.
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event) => event.key === "Escape" && onClose();

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          aria-label="Mobile"
          // Lenis should leave scrolling inside this panel alone.
          data-lenis-prevent
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22 }}
          className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white px-5 pt-2 pb-28 nav:hidden"
        >
          <ul>
            {mainMenu.map((item) => {
              const expanded = openGroup === item.label;

              return (
                <li key={item.label} className="border-b border-line">
                  <div className="flex items-center justify-between">
                    <Link href={item.href} onClick={onClose} className={`flex-1 py-3.5 font-medium ${isActive(item.href) ? "text-gold-dark" : ""}`}>
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        onClick={() => setOpenGroup(expanded ? null : item.label)}
                        aria-expanded={expanded}
                        aria-label={`${item.label} menu`}
                        className="grid size-11 place-items-center text-muted"
                      >
                        <ChevronDown size={18} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>

                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={onClose} className="block py-2 pl-4 text-sm last:mb-2">
                              {child.label} <small className="ml-1 text-muted">{child.note}</small>
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
