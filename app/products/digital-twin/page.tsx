import type { Metadata } from "next";
import { AssetSlot, Check, CTA, PageHeader, Section } from "@/components/ui";
import { TwinFlow } from "@/components/interactive";
import { media } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Digital Twin Technology",
  description: "A physics-based model of your machine, kept in line with measured behaviour using physics-informed neural networks.",
};

export default function Twin() {
  return (
    <>
      <PageHeader eyebrow="Digital twin" title="A model of your machine, checked against the real thing" copy="A digital twin pairs a physics-based model with live measurements, so you can see exactly where the machine has started to drift from how it should behave." crumbs={[{ label: "Products", href: "/products" }, { label: "Digital Twin" }]} photo={media.twinPump} />
      <Section eyebrow="Workflow" title="How the twin works"><TwinFlow /></Section>
      <Section tone="mist" eyebrow="Scope" title="What it covers">
        <div className="grid gap-10 lg:grid-cols-2">
          <ul className="grid gap-3 sm:grid-cols-2">
            {["Virtual system replication", "Rotordynamic analysis", "Vibration analysis", "Performance analytics", "Predictive diagnostics", "Operational optimisation"].map((i) => <Check key={i}>{i}</Check>)}
          </ul>
          <AssetSlot className="min-h-80" photo={media.pumpCfd} label="Pump model with simulation results" hint="" />
        </div>
      </Section>
      <CTA title="Discuss a digital twin for your asset" label="Request an Enquiry" href="/contact?type=Digital%20Twin" />
    </>
  );
}
