import Link from "next/link";
import { MountainSnow, Plane } from "lucide-react";

// Text logo drawn for this project in the gold style of the original brand.
export default function Logo() {
  return (
    <Link href="/" aria-label="Tourkatha home" className="flex flex-col items-center leading-none text-[#a8842a]">
      <span aria-hidden className="flex items-end gap-1">
        <MountainSnow size={20} strokeWidth={1.6} />
        <Plane size={14} strokeWidth={1.8} className="mb-1.5" />
      </span>
      <span className="bg-linear-to-b from-[#c9a63c] to-[#8a6a14] bg-clip-text pb-0.5 font-serif text-[23px] font-bold text-transparent italic">
        Tourkatha
      </span>
      <span aria-hidden className="text-[7px] font-medium tracking-[0.2em] uppercase">Every trip, a story</span>
    </Link>
  );
}
