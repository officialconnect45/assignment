"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { mainMenu } from "@/data/site";
import Button from "@/components/ui/Button";
import DesktopNavItem from "./DesktopNavItem";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Add a shadow once the page has moved.
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 10));

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`sticky top-0 z-50 bg-white/97 transition-shadow ${scrolled || menuOpen ? "shadow-card" : ""}`}>
      <div className="wrap flex h-18 items-center justify-between gap-5 nav:h-22">
        <Logo />

        <nav aria-label="Main" className="hidden nav:block">
          <ul className="flex items-center gap-4 xl:gap-5">
            {mainMenu.map((item) => (
              <DesktopNavItem key={item.label} item={item} active={isActive(item.href)} />
            ))}
            <li>
              <Button href="/plan-trip" size="sm" className="whitespace-nowrap">Plan Your Trip</Button>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3 nav:hidden">
          <Button href="/plan-trip" size="sm" className="whitespace-nowrap">Plan Trip</Button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-lg"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </motion.button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} isActive={isActive} />
    </header>
  );
}
