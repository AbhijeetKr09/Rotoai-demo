import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { Chain, CTA, MediaFrame, PageHeader, Section } from "@/components/ui";
import { site } from "@/lib/site";
import { media, photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Local System Setup",
  description: "How a RotoAI DAQ, laptop, sensors and machine are set up for local monitoring.",
};

const faq = [
  ["How do we get started?", "Send an enquiry describing your machine. We will go through sensors, DAQ and deployment with you."],
  ["What hardware is required?", "The machine, sensors suited to the measurement, a RotoAI DAQ and a laptop or local PC. Exact sensor choices are confirmed with you per application."],
  ["How does the DAQ connect to the laptop?", "By USB cable or Wi-Fi. Over Wi-Fi, the DAQ can create its own hotspot or join a 2.4 GHz network in the plant."],
  ["How is the software installed?", `${site.softwareName} is a desktop application with a standard Windows installer. We help with installation and the first recording.`],
  ["How do I view and analyse data?", "Live view, FFT and fault alerts run in the software on the local screen. You can also upload recorded files, and export the results as a PDF report."],
  ["Do we need an internet connection?", "No. Acquisition, analysis and reports all run on the local PC, and your data stays there."],
];

export default function Setup() {
  return (
    <>
      <PageHeader title="What a local installation looks like" copy="How the machine, sensors, DAQ and laptop connect for on-site monitoring." crumbs={[{ label: "Products", href: "/products" }, { label: "Local setup" }]} photo={photos.controlRoom} />
      <Section title="Machine, sensors, DAQ and laptop">
        <Chain items={["Industrial machine", "Sensors", "RotoAI DAQ", "Laptop / local PC", site.softwareName]} accent={[2, 4]} />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal from="left"><MediaFrame className="aspect-[4/3] rounded-3xl!" photo={media.testRig} /></Reveal>
          <Reveal from="right"><MediaFrame className="aspect-[4/3] rounded-3xl!" photo={media.daq} /></Reveal>
        </div>
      </Section>
      <Section tone="mist" title="Getting started" split>
        <div className="border-t border-navy-900/20">
          {faq.map(([q, a]) => (
            <details key={q} name="setup-faq" className="group border-b border-navy-900/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold text-navy-900 transition-colors duration-150 hover:text-magenta-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta-600 [&::-webkit-details-marker]:hidden">
                {q}
                <svg className="h-4 w-4 shrink-0 text-magenta-700 transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </summary>
              <p className="swap-in max-w-xl pb-6 leading-relaxed text-navy-800/85">{a}</p>
            </details>
          ))}
        </div>
      </Section>
      <CTA title="Plan your installation" label="Request an Enquiry" href="/contact?type=Laptop%20Setup%20and%20Installation" />
    </>
  );
}
