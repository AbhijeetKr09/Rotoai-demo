import type { Metadata } from "next";
import { CTA, MediaCard, PageHeader, Section } from "@/components/ui";
import { caseStudies } from "@/lib/content";
import { caseStudyPhotos, photos } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Selected RotoAI engineering projects in FEA, CFD and rotordynamics.",
};

export default function CaseStudies() {
  return (
    <>
      <PageHeader eyebrow="Case studies" title="Selected engineering projects" copy="Simulation and vibration work on medical devices, cutting tools, air conditioners and pumps." crumbs={[{ label: "Case Studies" }]} photo={photos.factory} />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((c) => (
            <MediaCard key={c.slug} as="h2" href={`/case-studies/${c.slug}`} photo={caseStudyPhotos[c.slug]} kicker={c.method} title={c.title} copy={c.focus} cta="Read the case study">
              <ul className="mt-4 space-y-1.5 text-sm text-navy-800/70">
                {c.areas.map((a) => <li key={a} className="border-l-2 border-navy-900/10 pl-3">{a}</li>)}
              </ul>
            </MediaCard>
          ))}
        </div>
      </Section>
      <CTA title="Working on a similar problem?" label="Request an Enquiry" href="/contact?type=Engineering%20Services" />
    </>
  );
}
