import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";

// Brown banner that closes every page.
export default function CtaBand({ title, text, primary, secondary }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-[#4b2f12] via-[#80541f] via-55% to-[#b47c36] text-white">
      <div className="absolute inset-y-0 right-0 w-full opacity-30 md:w-[44%] md:mask-[linear-gradient(to_right,transparent,black_45%)] md:opacity-80">
        <Photo name="cta" alt="" sizes="(min-width: 768px) 45vw, 100vw" />
      </div>

      <Reveal className="wrap relative grid items-center gap-7 py-14 md:py-18 lg:grid-cols-[1fr_auto_120px]">
        <div>
          <h2 className="font-serif text-[clamp(28px,3.8vw,44px)] leading-[1.15]">{title}</h2>
          <p className="mt-3 max-w-[430px] text-sm text-white/90">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={primary.href} arrow>{primary.label}</Button>
          <Button href={secondary.href} variant="light">{secondary.label}</Button>
        </div>
      </Reveal>
    </section>
  );
}
