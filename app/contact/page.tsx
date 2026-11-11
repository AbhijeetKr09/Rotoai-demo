import type { Metadata } from "next";
import { EnquiryForm } from "@/components/Forms";
import { PageHeader, Section } from "@/components/ui";
import { site } from "@/lib/site";
import { photos } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Request an Enquiry",
  description: "Send an engineering or product enquiry to RotoAI.",
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Contact({ searchParams }: Props) {
  const sp = await searchParams;
  const defaults = { type: one(sp.type), interest: one(sp.interest), deployment: one(sp.deployment) };
  const c = site.contact;
  return (
    <>
      <PageHeader eyebrow="Contact" title="Request an Enquiry" copy="Tell us about the machine, product or problem you are working on, and we will get back to you." crumbs={[{ label: "Contact / Enquiry" }]} photo={photos.controlRoom} />
      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <EnquiryForm defaults={defaults} />
          <aside className="space-y-4 text-sm text-navy-800/85">
            <h2 className="font-display text-lg font-bold text-navy-900">Contact details</h2>
            <p><a className="hover:underline" href={`mailto:${c.email}`}>{c.email}</a></p>
            <p><a className="hover:underline" href={c.phoneHref}>{c.phone}</a></p>
            <p><a className="hover:underline" href={c.mapUrl} target="_blank" rel="noreferrer">{c.address}</a></p>
          </aside>
        </div>
      </Section>
    </>
  );
}
