import { Check, X } from "lucide-react";

export default function CheckList({ items, excluded = false }) {
  const Icon = excluded ? X : Check;

  return (
    <ul className="space-y-2.5 text-sm">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Icon size={16} className={`mt-1 shrink-0 ${excluded ? "text-error" : "text-gold"}`} /> {item}
        </li>
      ))}
    </ul>
  );
}
