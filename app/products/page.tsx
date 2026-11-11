import type { Metadata } from "next";
import Link from "next/link";
import { CTA, MediaCard, PageHeader, Section } from "@/components/ui";
import { SystemFlow } from "@/components/SystemFlow";
import { photos, productPhotos } from "@/lib/placeholders";
import { products } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description: "RotoAI DAQ hardware, RotoAI Vision software and digital twin technology, deployed on a local PC or connected to the cloud.",
};

export default function Products() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Hardware and software, built by RotoAI"
        copy="A DAQ that captures signals on the machine, software that makes sense of them, and digital twin technology on top. Each part is designed to work with the others."
        crumbs={[{ label: "Products" }]}
        photo={photos.circuitBoard}
      />

      <Section
        eyebrow="How it fits together"
        title="From the sensor on your machine to a decision your team can act on"
        intro={`Sensors on the machine feed the RotoAI DAQ. The DAQ sends timestamped data to ${site.softwareName}, running on a local PC inside the plant or through a connected deployment.`}
      >
        <SystemFlow
          caption="Signal path"
          steps={[
            { icon: "machine", title: "Industrial machine", detail: "Motors, pumps, compressors, fans, gearboxes and CNC tools" },
            { icon: "sensor", title: "Sensors", detail: "Vibration, current, temperature and pressure" },
            { icon: "daq", title: "RotoAI DAQ", detail: "8 simultaneous channels, up to 10 kS/s, USB and Wi-Fi", ours: true },
            { icon: "software", title: site.softwareName, detail: "Live view, FFT, envelope and bearing-fault analysis", ours: true },
            { icon: "insight", title: "Machine-health insight", detail: "Health status, early warnings and the likely failing part" },
          ]}
          zones={[
            { label: "On your machine", span: 2, copy: "You provide the machine and access to mount sensors. We help you pick the right sensors for the job." },
            { label: "Supplied by RotoAI", span: 2, ours: true, copy: `DAQ hardware, ${site.softwareName} software, installation and deployment support.` },
            { label: "What your team gets", span: 1, copy: "Live readings, spectra, trends, fault alerts and engineering reports." },
          ]}
        />
      </Section>

      <Section tone="mist" eyebrow="Product range" title="Explore the products">
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <MediaCard key={p.slug} as="h2" href={p.href} photo={productPhotos[p.slug]} title={p.title} copy={p.short} />
          ))}
        </div>
        <p className="mt-6 text-sm text-navy-800/70">
          Setting up on a laptop? Read the <Link href="/products/setup" className="font-semibold text-magenta-700 underline">local setup guide</Link>.
        </p>
      </Section>
      <CTA title="Not sure which setup fits your plant?" label="Request an Enquiry" href="/contact?type=Software%20%2F%20RotoAI%20Vision" />
    </>
  );
}
