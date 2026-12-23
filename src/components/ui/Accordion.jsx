"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";

function AccordionItem({ item, open, onToggle }) {
  const answerId = useId();

  return (
    <li className="overflow-hidden rounded-[10px] border border-line bg-white">
      <h3>
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={answerId} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium transition-colors hover:text-gold-dark">
          {item.question}
          <span className="shrink-0 text-gold">{open ? <Minus size={16} /> : <Plus size={16} />}</span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={answerId} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}>
            <p className="px-5 pb-5 text-sm text-muted">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

// List of questions where one answer is open at a time.
export default function Accordion({ items, openFirst = false }) {
  const [openIndex, setOpenIndex] = useState(openFirst ? 0 : null);

  return (
    <ul className="space-y-2.5">
      {items.map((item, index) => (
        <AccordionItem
          key={item.question}
          item={item}
          open={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </ul>
  );
}
