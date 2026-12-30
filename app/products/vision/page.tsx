import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Check, CTA, PageHeader, Panel, Section } from "@/components/ui";
import { VisionScreens } from "@/components/interactive";
import { uploadFormats, uploadSteps, visionCapabilities } from "@/lib/content";
import { site } from "@/lib/site";
import { media } from "@/lib/media";

export const metadata: Metadata = {
  title: `${site.softwareName} Machine Health Monitoring`,
  description: "RotoAI Vision turns raw sensor readings into live values, spectra, trends, fault alerts and engineering reports.",
};

export default function Vision() {
  return (
    <>
      <PageHeader
        title={`${site.softwareName}, machine health made simple`}
        copy="Our software reads the DAQ in real time, runs FFT and fault analysis, and points to the component that is starting to wear. It runs on a local PC, with no internet needed."
        crumbs={[{ label: "Products", href: "/products" }, { label: site.softwareName }]}
        photo={media.visionDashboard}
        contain
      />

      <Section title="What the software does">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visionCapabilities.map((g, i) => (
            <Panel key={g.title} title={g.title} delay={i % 3} tone={i === 0 ? "navy" : i === 4 ? "sky" : "white"} className={i === 0 ? "[--tick:var(--color-magenta-400)]" : ""}>
              <ul className="space-y-2.5">{g.items.map((x) => <Check key={x}>{x}</Check>)}</ul>
            </Panel>
          ))}
        </div>
      </Section>

      <Section tone="mist" title="See the software" intro="Each machine is shown with its sensors placed on the layout. Live values, status and recent alerts sit on one screen.">
        <VisionScreens />
      </Section>

      <Section title="Analyse recorded files" intro={`No live connection needed. Upload a recording in ${uploadFormats.slice(0, -1).join(", ")} or ${uploadFormats.at(-1)} format and the software takes it from there.`}>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {uploadSteps.map((s, i) => (
            <Reveal as="li" key={s.title} from="left" delay={i}>
              <div className="h-full rounded-2xl bg-skyblue-100 p-6">
                <h3 className="font-display text-lg font-semibold text-navy-900">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-800/85">{s.copy}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal from="grow" as="figure" className="mt-5 overflow-hidden rounded-2xl border border-navy-900/15">
          <div className="relative aspect-[16/8]"><Image src={media.visionUpload.src} alt={media.visionUpload.alt} fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover object-top" /></div>
        </Reveal>
      </Section>
      <CTA title="See it running on your machine" label="Request an Enquiry" href="/contact?type=Software%20%2F%20RotoAI%20Vision&interest=RotoAI%20Vision" />
    </>
  );
}
