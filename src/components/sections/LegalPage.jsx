import PageHero from "@/components/ui/PageHero";
import { legalPages } from "@/data/legal";

// All four policy pages share this layout.
export default function LegalPage({ slug }) {
  const page = legalPages[slug];

  return (
    <>
      <PageHero breadcrumbs={[{ label: page.title }]} title={page.title} text={page.intro} />
      <article className="wrap py-10 md:py-14">
        <div className="max-w-[760px] space-y-8">
          {page.sections.map((section, index) => (
            <section key={section.title}>
              <h2 className="font-serif text-2xl font-medium">{index + 1}. {section.title}</h2>
              <p className="mt-2 text-body">{section.text}</p>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
