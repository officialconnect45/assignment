"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";

// One item of the desktop menu. Opens its dropdown on hover,
// and also with the small arrow button for keyboard users.
export default function DesktopNavItem({ item, active }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const closeWhenFocusLeaves = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
  };

  return (
    <li
      className="relative flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={close}
      onBlur={closeWhenFocusLeaves}
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <Link
        href={item.href}
        onClick={close}
        aria-current={active ? "page" : undefined}
        className={`relative py-2 text-[13px] font-medium whitespace-nowrap transition-colors hover:text-gold-dark ${active ? "text-gold-dark" : ""}`}
      >
        {item.label}
        {active && <motion.span layoutId="nav-underline" className="absolute inset-x-0 bottom-0 h-0.5 bg-gold" />}
      </Link>

      {item.children && (
        <>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={`${item.label} menu`}
            className="ml-0.5 rounded p-1 text-muted"
          >
            <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.18 }}
                className="absolute top-full -left-4 w-[250px] pt-3"
              >
                <ul className="rounded-xl border border-line bg-white p-2 shadow-card-hover">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} onClick={close} className="block rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors hover:bg-gold-pale">
                        {child.label}
                        <small className="block text-[11.5px] font-normal text-muted">{child.note}</small>
                      </Link>
                    </li>
                  ))}
                  <li className="mt-1 border-t border-line pt-1">
                    <Link href={item.href} onClick={close} className="block rounded-lg px-3 py-2 text-[13.5px] font-medium text-gold-dark hover:bg-gold-pale">
                      {item.allLabel}
                    </Link>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </li>
  );
}
