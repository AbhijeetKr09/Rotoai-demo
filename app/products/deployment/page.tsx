import type { Metadata } from "next";
import { DeploymentTabs } from "@/components/interactive";
import Reveal from "@/components/Reveal";
import { CTA, PageHeader, Panel, Section } from "@/components/ui";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "IoT and Non-IoT Deployment",
  description: "Run RotoAI DAQ and RotoAI Vision on a local PC inside the plant, or connect them to the cloud for remote access.",
};

export default function Deployment() {
  return (
    <>
      <PageHeader title="Two ways to deploy RotoAI DAQ" copy="Keep everything on a local PC inside the plant, or connect the DAQ to the cloud for remote access. The choice changes how data travels, where analysis runs and who can see it." crumbs={[{ label: "Products", href: "/products" }, { label: "Deployment" }]} photo={photos.processPlant} />
      <Section>
        <Reveal from="grow"><DeploymentTabs /></Reveal>
        <div className="mt-16 overflow-x-auto border-t-2 border-navy-900">
          <table className="w-full min-w-[32rem] border-collapse text-left">
            <caption className="sr-only">Non-IoT vs IoT deployment</caption>
            <thead><tr><th scope="col" className="py-4 pr-6"></th><th scope="col" className="py-4 pr-6">Non-IoT / On-Premise</th><th scope="col" className="py-4 pr-6">IoT / Connected</th></tr></thead>
            <tbody>
              {[
                ["Data path", "DAQ to local PC", "DAQ to connectivity layer to cloud"],
                ["Where analysis runs", "On the local PC", "Cloud layer and dashboard"],
                ["How data is sent", "Live over USB or Wi-Fi", "Recorded captures at an interval you set"],
                ["Internet", "Not required for the local workflow", "Required for transmission"],
                ["Access", "Local screen", "Web dashboard, local PC, company server"],
              ].map(([a, b, c]) => (
                <tr key={a} className="border-t border-navy-900/10"><th scope="row" className="py-4 pr-6 font-medium text-navy-800/80">{a}</th><td className="py-4 pr-6">{b}</td><td className="py-4 pr-6">{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Panel as="h2" from="left" tone="sky" title="When data has to stay on site">Choose on-premise. Recordings, layouts and reports are stored on the local PC, and RotoAI Vision needs no internet connection, so it also suits isolated plant networks.</Panel>
          <Panel as="h2" from="right" tone="navy" title="When you need to see it from elsewhere">Choose connected. The DAQ sends captures over an encrypted link, and the web dashboard shows whether each unit is online. You can also change its rate, range and interval from there.</Panel>
        </div>
      </Section>
      <CTA title="Not sure which setup fits your plant?" label="Request an Enquiry" href="/contact?type=IoT%20Deployment" />
    </>
  );
}
