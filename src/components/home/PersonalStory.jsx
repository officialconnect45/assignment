import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import Stats from "@/components/sections/Stats";

// Two-column block with the arch-shaped photo.
export default function PersonalStory() {
  return (
    <section className="bg-[radial-gradient(60%_80%_at_80%_40%,#fff,transparent_70%)] py-14 md:py-19">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.04fr_1fr]">
        <Reveal>
          <p className="text-[11px] font-medium tracking-[0.16em] text-gold-dark uppercase">Your journey. Your story.</p>
          <h2 className="mt-3 max-w-[460px] font-serif text-[clamp(28px,3.4vw,40px)] leading-[1.15] font-medium">Personalized Itineraries, Unforgettable Experiences</h2>
          <p className="mt-4 max-w-[470px] text-sm text-muted">
            No two travellers want the same holiday. We listen first, then build a plan around your interests, your budget and the pace you enjoy.
          </p>
          <Button href="/plan-trip" arrow className="mt-6">Plan Your Personalized Trip</Button>
          <Stats className="mt-8" />
        </Reveal>

        <Reveal delay={0.15} className="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-[50%_50%_16px_16px/34%_34%_16px_16px] bg-gold-pale">
          <Photo name="story" alt="Two friends sitting on the roof of a van at dusk" sizes="(min-width: 1024px) 520px, 100vw" className="object-[25%_center]" />
        </Reveal>
      </div>
    </section>
  );
}
