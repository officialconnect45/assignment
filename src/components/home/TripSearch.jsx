"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Globe, MapPin, Search, Star, UserRound } from "lucide-react";
import { destinations } from "@/data/destinations";
import Button from "@/components/ui/Button";

const tabs = [
  { value: "domestic", label: "Domestic Tours", icon: Star },
  { value: "international", label: "International Tours", icon: Globe },
];

function Field({ icon: Icon, label, children }) {
  return (
    <label className="flex flex-auto items-center gap-3 rounded-[10px] border border-line bg-white px-3.5 py-2.5 transition-colors focus-within:border-gold">
      <Icon size={18} className="shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="block text-[11.5px] leading-tight whitespace-nowrap text-muted">{label}</span>
        {children}
      </span>
    </label>
  );
}

const inputClass = "w-full bg-transparent text-[13px] font-medium outline-none placeholder:text-ink";

// Collects the basics, then opens the trip planner with them already filled in.
export default function TripSearch() {
  const router = useRouter();
  const [type, setType] = useState("domestic");
  const suggestions = destinations.filter((place) => place.region === type);

  const handleSubmit = (event) => {
    event.preventDefault();
    const query = new URLSearchParams(new FormData(event.target));
    query.set("type", type);
    router.push(`/plan-trip?${query}`);
  };

  return (
    <form onSubmit={handleSubmit} role="search" aria-label="Find your trip" className="max-w-[780px]">
      <div role="group" aria-label="Trip type" className="flex gap-1.5 md:px-3">
        {tabs.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            onClick={() => setType(value)}
            aria-pressed={type === value}
            className={`flex items-center gap-2 rounded-t-xl px-3.5 py-3.5 text-[13px] font-medium transition-colors md:px-6 ${type === value ? "bg-white text-gold-dark" : "bg-white/55 text-muted hover:text-gold-dark"}`}
          >
            <Icon size={16} className="shrink-0" /> {label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl rounded-tl-none bg-white p-4 shadow-[0_14px_40px_rgb(90_60_15/0.16)] md:flex-row md:rounded-tl-2xl">
        <Field icon={MapPin} label="Where do you want to go?">
          <input name="destination" list="search-places" placeholder="Destination" autoComplete="off" className={inputClass} />
          <datalist id="search-places">
            {suggestions.map((place) => <option key={place.slug} value={place.name} />)}
          </datalist>
        </Field>
        <Field icon={CalendarDays} label="Travel date">
          <input name="date" type="date" className={inputClass} />
        </Field>
        <Field icon={UserRound} label="Travellers">
          <select name="adults" defaultValue="2" className={inputClass}>
            {Array.from({ length: 10 }, (_, index) => index + 1).map((count) => (
              <option key={count} value={count}>{count} {count === 1 ? "Traveller" : "Travellers"}</option>
            ))}
          </select>
        </Field>
        <Button type="submit" className="min-h-13 md:px-7"><Search size={16} /> Search</Button>
      </div>
    </form>
  );
}
