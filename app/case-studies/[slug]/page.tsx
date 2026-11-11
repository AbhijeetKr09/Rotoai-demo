import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssetSlot, Check, CTA, PageHeader, Section } from "@/components/ui";
import { caseStudies } from "@/lib/content";
import { caseStudyPhotos } from "@/lib/placeholders";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  return { title: c?.title ?? "Case study", description: c?.focus };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();

  const blocks: [string, string][] = [
    ["Project overview", c.overview],
    ["Engineering challenge", c.challenge],
    ["Objective", c.objective],
  ];

  return (
    <>
      <PageHeader eyebrow={`Case study · ${c.method}`} title={c.title} copy={c.focus} crumbs={[{ label: "Case Studies", href: "/case-studies" }, { label: c.title }]} photo={caseStudyPhotos[c.slug]} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="space-y-8">
            {blocks.map(([h, t]) => (
              <div key={h}>
                <h2 className="font-display text-xl font-bold text-navy-900">{h}</h2>
                <p className="mt-2 text-navy-800/85">{t}</p>
              </div>
            ))}
            <div>
              <h2 className="font-display text-xl font-bold text-navy-900">Methodology</h2>
              <ul className="mt-3 space-y-2">{c.methodology.map((m) => <Check key={m}>{m}</Check>)}</ul>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy-900">Key areas</h2>
              <ul className="mt-3 space-y-2">{c.areas.map((m) => <Check key={m}>{m}</Check>)}</ul>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy-900">Key findings and outcome</h2>
              <p className="mt-2 text-navy-800/85">{c.outcome}</p>
            </div>
          </div>
          <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <AssetSlot className="aspect-[4/5]" photo={caseStudyPhotos[c.slug]} label="Project image" hint="" />
          </div>
        </div>
      </Section>
      <CTA title="Working on a similar problem?" label="Request an Enquiry" href={`/contact?type=Engineering%20Services&interest=${encodeURIComponent(c.title)}`} />
    </>
  );
}
