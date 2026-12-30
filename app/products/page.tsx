import type { Metadata } from "next";
import Link from "next/link";
import { VisionScreens } from "@/components/interactive";
import { CTA, MediaCard, PageHeader, Panel, Section } from "@/components/ui";
import Reveal from "@/components/Reveal";
import { SystemFlow } from "@/components/SystemFlow";
import { photos, productPhotos } from "@/lib/media";
import { daqSignals, products } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description: "RotoAI DAQ hardware, RotoAI Vision software and digital twin technology, deployed on a local PC or connected to the cloud.",
};

export default function Products() {
  return (
    <>
      <PageHeader
        title="Hardware and software, built by RotoAI"
        copy="A DAQ that captures signals on the machine, software that makes sense of them, and digital twin technology on top. Each part is designed to work with the others."
        crumbs={[{ label: "Products" }]}
        photo={photos.circuitBoard}
        facts={[["8 channels", "sampled at the same time"], ["10 kS/s", "on every channel"], ["USB + Wi-Fi", "to a PC in the plant"], ["2 set-ups", "on-premise or connected"]]}
      />

      <Section
        title="From the sensor on your machine to a decision your team can act on"
        intro={`Sensors on the machine feed the RotoAI DAQ. The DAQ sends timestamped data to ${site.softwareName}, running on a local PC inside the plant or through a connected deployment.`}
      >
        <Reveal from="grow"><div className="rounded-3xl bg-skyblue-100 p-6 sm:p-10 lg:p-12">
        <SystemFlow
          steps={[
            { title: "Industrial machine", detail: "Motors, pumps, compressors, fans, gearboxes and CNC tools" },
            { title: "Sensors", detail: "Vibration, current, temperature and pressure" },
            { title: "RotoAI DAQ", detail: "8 simultaneous channels, up to 10 kS/s, USB and Wi-Fi", ours: true },
            { title: site.softwareName, detail: "Live view, FFT, envelope and bearing-fault analysis", ours: true },
            { title: "Machine-health insight", detail: "Health status, early warnings and the likely failing part" },
          ]}
          zones={[
            { label: "On your machine", span: 2, copy: "You provide the machine and access to mount sensors. We help you pick the right sensors for the job." },
            { label: "Supplied by RotoAI", span: 2, ours: true, copy: `DAQ hardware, ${site.softwareName} software, installation and deployment support.` },
            { label: "What your team gets", span: 1, copy: "Live readings, spectra, trends, fault alerts and engineering reports." },
          ]}
        />
        </div></Reveal>
      </Section>

      <Section tone="mist" title="Explore the products" intro="Take one part, or have the DAQ, software and twin set up together.">
        <div className="grid gap-5 md:grid-cols-2">
          {products.map((p, i) => (
            <MediaCard key={p.slug} as="h3" from={i % 2 ? "right" : "left"} href={p.href} photo={productPhotos[p.slug]} title={p.title} copy={p.short} />
          ))}
        </div>
        <p className="mt-8 text-navy-800/85">
          Setting up on a laptop? Read the <Link href="/products/setup" className="font-semibold text-magenta-700 underline">local setup guide</Link>.
        </p>
      </Section>

      <Section title="What you can connect" intro="Sensors depend on the machine. We help you choose them and decide where they go.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {daqSignals.map((x, i) => <Panel key={x.title} title={x.title} delay={i} tone={i % 3 ? "white" : "sky"}>{x.copy}</Panel>)}
        </div>
      </Section>

      <Section tone="mist" title="See the software" intro="Real screens from RotoAI Vision. Pick one to slide it into view.">
        <VisionScreens />
      </Section>
      <CTA title="Not sure which setup fits your plant?" label="Request an Enquiry" href="/contact?type=Software%20%2F%20RotoAI%20Vision" />
    </>
  );
}
