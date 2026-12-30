import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { SectorExplorer } from "@/components/interactive";
import { CTA, LinkRows, LogoList, PageHeader, Section } from "@/components/ui";
import { caseStudies, portfolio } from "@/lib/content";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Client Portfolio",
  description: "Engineering projects RotoAI has worked on for clients, and the institutions and programmes that support us.",
};

export default function Portfolio() {
  return (
    <>
      <PageHeader title="Client work and supporters" copy="The engineering problems we have worked on for clients, and the institutions and programmes that back RotoAI." crumbs={[{ label: "Client Portfolio" }]} photo={photos.robotArm} />

      <Section title="What clients have asked us to solve" intro="Five of our engineering projects, by the kind of product involved. We name a client only when they have agreed to it." split>
        <LinkRows items={caseStudies.map((c) => ({ href: `/case-studies/${c.slug}`, title: c.title, copy: c.focus, aside: c.sector }))} />
      </Section>

      <Section tone="mist" title="Sectors we serve" intro="Point at a panel, or tap it, to open it.">
        <Reveal from="grow"><SectorExplorer /></Reveal>
      </Section>
      <Section title="Academic and incubation support">
        <LogoList items={portfolio.institutional} />
      </Section>
      <Section tone="mist" title="Government and industry support">
        <LogoList items={portfolio.ecosystem} />
      </Section>
      <CTA title="Want to work with us?" label="Request an Enquiry" href="/contact" />
    </>
  );
}
