import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

const base =
  "flex size-13 items-center justify-center gap-2.5 rounded-full text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 md:h-13 md:w-auto md:px-4.5";

// Call and WhatsApp buttons that stay in the corner. Icons only on phones.
export default function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3">
      <a href={site.phoneLink} aria-label="Call Tourkatha" className={`${base} bg-[#0b5bd3]`}>
        <Phone size={20} fill="currentColor" strokeWidth={0} />
        <span className="hidden md:inline">Call Now</span>
      </a>
      <a href={site.whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className={`${base} pulse-ring bg-[#1fb657]`}>
        <MessageCircle size={22} fill="currentColor" strokeWidth={0} />
        <span className="hidden md:inline">WhatsApp</span>
      </a>
    </div>
  );
}
