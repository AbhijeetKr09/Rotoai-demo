import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MediaFrame, Check, CTA, PageHeader, Panel, ProjectCards, Section } from "@/components/ui";
import Reveal from "@/components/Reveal";
import { caseStudies } from "@/lib/content";
import { caseStudyArt, caseStudyExtraArt } from "@/lib/media";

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
  const extra = caseStudyExtraArt[c.slug];
  const at = caseStudies.indexOf(c);
  const others = [1, 2, 3].map((n) => caseStudies[(at + n) % caseStudies.length].slug);

  const blocks: [string, string][] = [
    ["Project overview", c.overview],
    ["Engineering challenge", c.challenge],
    ["Objective", c.objective],
  ];

  return (
    <>
      <PageHeader meta={`${c.method}, ${c.sector.toLowerCase()}${c.ongoing ? " (ongoing)" : ""}`} title={c.title} copy={c.focus} crumbs={[{ label: "Case Studies", href: "/case-studies" }, { label: c.title }]} photo={caseStudyArt[c.slug]} contain={!!c.imageNote} morph={`case-${c.slug}`} />
      <Section>
        <div className="grid gap-5 lg:grid-cols-3">
          {blocks.map(([h, t], i) => <Panel key={h} as="h2" title={h} delay={i} tone={i === 0 ? "sky" : "white"}>{t}</Panel>)}
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <Panel as="h2" from="left" title="How we approached it" tone="navy" className={`[--tick:var(--color-magenta-400)] ${extra ? "lg:col-span-7" : "lg:col-span-12"}`}>
            <ul className="space-y-3">{c.methodology.map((m) => <Check key={m}>{m}</Check>)}</ul>
          </Panel>
          {extra && (
            <Reveal from="right" className="lg:col-span-5">
              <MediaFrame className="aspect-[4/3] rounded-2xl! lg:aspect-auto lg:h-full lg:min-h-80" photo={extra} />
            </Reveal>
          )}
          <Panel as="h2" from="left" title="Key areas" className="lg:col-span-5">
            <ul className="space-y-3">{c.areas.map((m) => <Check key={m}>{m}</Check>)}</ul>
          </Panel>
          <Panel as="h2" from="right" title={c.ongoing ? "Where it stands" : "What the study gives"} className="lg:col-span-7"><p className="text-lg">{c.outcome}</p></Panel>
        </div>
        <p className="mt-6 max-w-3xl text-sm text-navy-800/80">{c.imageNote ?? `${extra ? "Images from the RotoAI simulation models." : "Image from the RotoAI simulation model."} Client names and measured figures are not published.`}</p>
      </Section>
      <Section tone="mist" title="More projects">
        <ProjectCards slugs={others} />
      </Section>
      <CTA title="Working on a similar problem?" label="Request an Enquiry" href={`/contact?type=Engineering%20Services&interest=${encodeURIComponent(c.title)}`} />
    </>
  );
}
