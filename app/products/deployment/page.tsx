import type { Metadata } from "next";
import { DeploymentTabs } from "@/components/interactive";
import { CTA, PageHeader, Section } from "@/components/ui";
import { photos } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "IoT and Non-IoT Deployment",
  description: "Run RotoAI DAQ and RotoAI Vision on a local PC inside the plant, or connect them to the cloud for remote access.",
};

export default function Deployment() {
  return (
    <>
      <PageHeader eyebrow="Deployment" title="Two ways to deploy RotoAI DAQ" copy="Keep everything on a local PC inside the plant, or connect the DAQ to the cloud for remote access. The choice changes how data travels, where analysis runs and who can see it." crumbs={[{ label: "Products", href: "/products" }, { label: "Deployment" }]} photo={photos.processPlant} />
      <Section tone="mist">
        <DeploymentTabs />
        <div className="mt-10 overflow-x-auto rounded-xl border border-navy-900/15 bg-white">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <caption className="sr-only">Non-IoT vs IoT deployment</caption>
            <thead className="bg-mist-100"><tr><th scope="col" className="p-3"></th><th scope="col" className="p-3">Non-IoT / On-Premise</th><th scope="col" className="p-3">IoT / Connected</th></tr></thead>
            <tbody>
              {[
                ["Data path", "DAQ to local PC", "DAQ to connectivity layer to cloud"],
                ["Where analysis runs", "On the local PC", "Cloud layer and dashboard"],
                ["Internet", "Not required for the local workflow", "Required for transmission"],
                ["Access", "Local screen", "Web dashboard, local PC, company server"],
              ].map(([a, b, c]) => (
                <tr key={a} className="border-t border-navy-900/10"><th scope="row" className="p-3 font-medium text-navy-800/80">{a}</th><td className="p-3">{b}</td><td className="p-3">{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-navy-800/70">Security and data-handling details for each option are being finalised. Ask us about the specifics for your plant.</p>
      </Section>
      <CTA title="Not sure which setup fits your plant?" label="Request an Enquiry" href="/contact?type=IoT%20Deployment" />
    </>
  );
}
