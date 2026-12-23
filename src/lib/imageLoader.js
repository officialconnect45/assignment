// next/image calls this to build the URL for each width in the srcset.
// Example: "/images/goa" at width 960 -> "/images/goa-960.webp"
export default function imageLoader({ src, width }) {
  return `${src}-${width}.webp`;
}
