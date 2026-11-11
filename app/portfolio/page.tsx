import type { Metadata } from "next";
import { CTA, LogoList, PageHeader, Section } from "@/components/ui";
import { industries, portfolio } from "@/lib/content";
import { photos } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Client Portfolio",
  description: "RotoAI clients, project partners and the institutions and programmes that support us.",
};

export default function Portfolio() {
  return (
    <>
      <PageHeader eyebrow="Client portfolio" title="Clients and supporters" copy="The companies we work with, and the institutions and programmes that back RotoAI." crumbs={[{ label: "Client Portfolio" }]} photo={photos.robotArm} />

      <Section eyebrow="Clients" title="Clients and Project Partners">
        {portfolio.clients.length === 0 ? (
          <p className="max-w-xl rounded-xl border border-dashed border-navy-900/30 bg-mist-50 p-6 text-sm text-navy-800/80">
            Client names and project references will appear here as each client approves publication.
          </p>
        ) : null}
        <p className="mt-6 text-sm font-semibold text-navy-900">Sectors we work in</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-800/80">
          {industries.map((i) => <li key={i}>{i}</li>)}
        </ul>
      </Section>

      <Section tone="mist" eyebrow="Institutions" title="Academic and incubation support">
        <LogoList items={portfolio.institutional} />
      </Section>
      <Section eyebrow="Programmes" title="Government and industry support">
        <LogoList items={portfolio.ecosystem} />
      </Section>
      <CTA title="Want to work with us?" label="Request an Enquiry" href="/contact" />
    </>
  );
}
