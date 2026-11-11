import type { Metadata } from "next";
import Image from "next/image";
import { AssetSlot, Check, Chain, CTA, PageHeader, Section } from "@/components/ui";
import { DemoDashboard } from "@/components/interactive";
import { uploadFormats, uploadSteps, visionCapabilities } from "@/lib/content";
import { site } from "@/lib/site";
import { media } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: `${site.softwareName} Machine Health Monitoring`,
  description: "RotoAI Vision turns raw sensor readings into live values, spectra, trends, fault alerts and engineering reports.",
};

export default function Vision() {
  return (
    <>
      <PageHeader
        eyebrow="Software"
        title={`${site.softwareName}, machine health made simple`}
        copy="Our software reads the DAQ in real time, runs FFT and fault analysis, and points to the component that is starting to wear. It runs on a local PC, with no internet needed."
        crumbs={[{ label: "Products", href: "/products" }, { label: site.softwareName }]}
        photo={media.machines}
      />

      <Section eyebrow="Capabilities" title="What the software does">
        <div className="grid gap-10 lg:grid-cols-2">
          <ul className="grid gap-3 sm:grid-cols-2">{visionCapabilities.map((c) => <Check key={c}>{c}</Check>)}</ul>
          <AssetSlot className="min-h-80" photo={media.visionDashboard} label={`${site.softwareName} plant layout with live sensor channels`} hint="" />
        </div>
      </Section>

      <Section tone="mist" eyebrow="Dashboard" title="Machine-health dashboard" intro="Each machine is shown with its sensors placed on the layout. Live values, health status, sensor health and active alerts sit on one screen, and you can switch between top, side, detail and isometric views. Current and oil-level channels appear where the system is set up for them.">
        <DemoDashboard />
        <figure className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-card">
            <Image src={media.visionAnnotated.src} alt={media.visionAnnotated.alt} width={1920} height={1013} sizes="(min-width: 1280px) 1200px, 100vw" className="h-auto w-full" />
          </div>
          <figcaption className="mt-3 text-sm text-navy-800/70">The real dashboard: engine-room layout with current, vibration, temperature and oil-level channels. The interactive panel above uses sample values.</figcaption>
        </figure>
      </Section>

      <Section eyebrow="File analysis" title="Analyse recorded files" intro={`No live connection needed. Upload a recording in ${uploadFormats.slice(0, -1).join(", ")} or ${uploadFormats.at(-1)} format and the software takes it from there.`}>
        <Chain items={uploadSteps.map((s) => s.title)} accent={[4]} />
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {uploadSteps.map((s) => (
            <div key={s.title} className="rounded-xl border border-navy-900/10 bg-white p-4">
              <dt className="font-mono text-xs font-medium uppercase text-magenta-700">{s.title}</dt>
              <dd className="mt-1 text-sm text-navy-800/80">{s.copy}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <CTA title="See it running on your machine" label="Request an Enquiry" href="/contact?type=Software%20%2F%20RotoAI%20Vision&interest=RotoAI%20Vision" />
    </>
  );
}
