import Link from "next/link";
import { getDestination } from "@/data/destinations";

// Small links to destination pages, created from a list of slugs.
export default function PlaceChips({ slugs }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {slugs.map((slug) => (
        <li key={slug}>
          <Link href={`/destinations/${slug}`} className="block rounded-full bg-gold-pale px-3 py-1 text-xs font-medium text-gold-dark transition-colors hover:bg-gold hover:text-white">
            {getDestination(slug).name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
