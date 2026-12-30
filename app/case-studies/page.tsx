import type { Metadata } from "next";
import { CTA, MediaCard, PageHeader, Section } from "@/components/ui";
import { caseStudies } from "@/lib/content";
import { caseStudyArt, photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Selected RotoAI engineering projects in condition monitoring, FEA, CFD and vibration analysis.",
};

export default function CaseStudies() {
  return (
    <>
      <PageHeader title="Selected engineering projects" copy="Monitoring, simulation and vibration work on pump lines, medical devices, cutting tools and air conditioners." crumbs={[{ label: "Case Studies" }]} photo={photos.factory} />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2">
          {caseStudies.map((c, i) => (
            <MediaCard key={c.slug} as="h2" from={i === 0 ? "grow" : i % 2 ? "left" : "right"} href={`/case-studies/${c.slug}`} photo={caseStudyArt[c.slug]} morph={`case-${c.slug}`} kicker={`${c.method}, ${c.sector.toLowerCase()}`} title={c.title} copy={c.focus} cta="Read the case study" wide={i === 0}>
              <p className="mt-4 text-sm leading-relaxed text-navy-800/75">{c.areas.join(", ")}</p>
            </MediaCard>
          ))}
        </div>
      </Section>
      <CTA title="Working on a similar problem?" label="Request an Enquiry" href="/contact?type=Engineering%20Services" />
    </>
  );
}
