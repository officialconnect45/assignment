import { Compass, Headphones, MountainSnow, ShieldCheck } from "lucide-react";
import { reasons } from "@/data/content";
import Reveal from "@/components/ui/Reveal";

const icons = { mountain: MountainSnow, compass: Compass, support: Headphones, shield: ShieldCheck };

export default function ReasonCards() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 md:gap-4.5 lg:grid-cols-4">
      {reasons.map((reason, index) => {
        const Icon = icons[reason.icon];

        return (
          <Reveal key={reason.title} delay={index * 0.08}>
            <div className="group h-full rounded-xl border border-line bg-white/70 px-5 py-7 text-center transition duration-300 hover:bg-white hover:shadow-card">
              <Icon size={38} strokeWidth={1.3} className="mx-auto text-gold transition-transform duration-300 group-hover:-translate-y-1" />
              <h3 className="mt-4 font-semibold">{reason.title}</h3>
              <p className="mt-1 text-[13px] text-muted">{reason.text}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
