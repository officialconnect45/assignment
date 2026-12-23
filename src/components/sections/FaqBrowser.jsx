"use client";

import Accordion from "@/components/ui/Accordion";
import { faqGroups } from "@/data/faqs";
import useActiveSection from "@/hooks/useActiveSection";

const groupIds = faqGroups.map((group) => group.id);

// Topic links on the left follow the group you are reading on the right.
export default function FaqBrowser() {
  const activeId = useActiveSection(groupIds);

  return (
    <div className="wrap grid items-start gap-9 py-10 md:py-14 lg:grid-cols-[240px_1fr] lg:gap-14">
      <nav aria-label="FAQ topics" className="lg:sticky lg:top-28">
        <ul className="flex flex-wrap gap-2 lg:block lg:border-l lg:border-line">
          {faqGroups.map((group) => (
            <li key={group.id}>
              <a
                href={`#${group.id}`}
                aria-current={activeId === group.id ? "true" : undefined}
                className={`block rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] transition-colors hover:text-gold-dark lg:-ml-px lg:rounded-none lg:border-0 lg:border-l-2 lg:bg-transparent lg:py-2 ${activeId === group.id ? "font-medium text-ink lg:border-gold" : "text-muted lg:border-transparent"}`}
              >
                {group.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-11">
        {faqGroups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-28">
            <h2 className="mb-4 font-serif text-[26px] leading-tight font-medium">{group.title}</h2>
            <Accordion items={group.items} />
          </section>
        ))}
      </div>
    </div>
  );
}
