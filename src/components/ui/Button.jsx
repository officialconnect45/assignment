import Link from "next/link";
import { ArrowRight } from "lucide-react";

const variants = {
  gold: "bg-linear-to-b from-[#b0832d] to-[#94691e] text-white shadow-gold hover:brightness-110",
  ghost: "border border-[#d6c193] bg-white/60 text-gold-dark hover:border-gold hover:bg-white",
  light: "border border-white/55 bg-[#281808]/45 text-white hover:bg-[#281808]/70",
};

const sizes = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3 text-[15px]",
};

// One button for the whole site. With "href" it is a link, without it a <button>.
export default function Button({ href, variant = "gold", size = "md", arrow = false, className = "", children, ...rest }) {
  const classes = `group inline-flex items-center justify-center gap-2.5 rounded-lg text-center font-medium transition duration-200 hover:-translate-y-0.5 ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {children}
      {arrow && <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />}
    </>
  );

  if (!href) {
    return <button className={classes} {...rest}>{content}</button>;
  }

  // Pages of this site use Next's Link. Phone, WhatsApp and #anchors use a normal <a>.
  const Tag = href.startsWith("/") ? Link : "a";
  return <Tag href={href} className={classes} {...rest}>{content}</Tag>;
}
