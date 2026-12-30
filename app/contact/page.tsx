import type { Metadata } from "next";
import { EnquiryForm } from "@/components/Forms";
import { PageHeader, Section } from "@/components/ui";
import { site } from "@/lib/site";
import { photos } from "@/lib/media";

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
      <PageHeader title="Request an Enquiry" copy="Tell us about the machine, product or problem you are working on, and we will get back to you." crumbs={[{ label: "Contact / Enquiry" }]} photo={photos.controlRoom} />
      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <EnquiryForm defaults={defaults} />
          <aside className="space-y-4 text-sm text-navy-800/85">
            <h2 className="font-display text-lg font-semibold text-navy-900">Contact details</h2>
            <p><a className="hover:underline" href={`mailto:${c.email}`}>{c.email}</a></p>
            <p><a className="hover:underline" href={c.phoneHref}>{c.phone}</a></p>
            <p><a className="hover:underline" href={c.mapUrl} target="_blank" rel="noreferrer">{c.address}</a></p>
            <p><a className="hover:underline" href={c.linkedin} target="_blank" rel="noreferrer">RotoAI on LinkedIn</a></p>
            <h2 className="pt-6 font-display text-lg font-semibold text-navy-900">What helps us reply faster</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>The machine or part, and what it does</li>
              <li>What you are seeing, or what you want to find out</li>
              <li>Any sensors, recordings or drawings you already have</li>
              <li>Whether data can leave the plant</li>
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
