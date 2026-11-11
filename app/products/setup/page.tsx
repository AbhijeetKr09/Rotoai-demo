import type { Metadata } from "next";
import { AssetSlot, Chain, CTA, PageHeader, Section } from "@/components/ui";
import { site } from "@/lib/site";
import { media, photos } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Local System Setup",
  description: "How a RotoAI DAQ, laptop, sensors and machine are set up for local monitoring.",
};

const faq = [
  ["How do we get started?", "Send an enquiry describing your machine. We will go through sensors, DAQ and deployment with you."],
  ["What hardware is required?", "The machine, sensors suited to the measurement, a RotoAI DAQ and a laptop or local PC. Exact sensor choices are confirmed with you per application."],
  ["How does the DAQ connect to the laptop?", "The first-generation DAQ offers USB and Wi-Fi connectivity."],
  ["How is the software installed?", `Installation steps and system requirements for ${site.softwareName} are being finalised and will be shared with your order.`],
  ["How do I view and analyse data?", "Live view, FFT and fault alerts run in the software on the local screen. You can also upload recorded files for analysis."],
];

export default function Setup() {
  return (
    <>
      <PageHeader eyebrow="Setup guide" title="What a local installation looks like" copy="How the machine, sensors, DAQ and laptop connect for on-site monitoring." crumbs={[{ label: "Products", href: "/products" }, { label: "Local setup" }]} photo={photos.controlRoom} />
      <Section eyebrow="Arrangement" title="Machine, sensors, DAQ and laptop">
        <Chain items={["Industrial machine", "Sensors", "RotoAI DAQ", "Laptop / local PC", site.softwareName]} accent={[2]} />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <AssetSlot className="aspect-[4/3]" photo={media.visionDashboard} label="RotoAI Vision on the local PC" hint="" />
          <AssetSlot className="aspect-[4/3]" photo={media.machines} label="Machines with sensors mounted" hint="" />
        </div>
      </Section>
      <Section tone="mist" eyebrow="Questions" title="Getting started">
        <dl className="max-w-3xl divide-y divide-navy-900/10 rounded-xl border border-navy-900/15 bg-white">
          {faq.map(([q, a]) => (
            <div key={q} className="p-5"><dt className="font-semibold text-navy-900">{q}</dt><dd className="mt-1 text-sm text-navy-800/80">{a}</dd></div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-navy-800/70">This page is an overview. Operating-system support and installation requirements are confirmed separately.</p>
      </Section>
      <CTA title="Plan your installation" label="Request an Enquiry" href="/contact?type=Laptop%20Setup%20and%20Installation" />
    </>
  );
}
