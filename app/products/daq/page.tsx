import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { Check, CTA, PageHeader, Panel, Section } from "@/components/ui";
import { daqReaderFeatures, daqSignals, daqSpecs } from "@/lib/content";
import { media } from "@/lib/media";

export const metadata: Metadata = {
  title: "RotoAI DAQ",
  description: "The RotoAI 8-channel DAQ captures vibration, current, temperature and pressure signals for condition monitoring. A next-generation unit is in development.",
};

export default function Daq() {
  return (
    <>
      <PageHeader
        title="RotoAI DAQ, data acquisition built for condition monitoring"
        copy="A compact unit that sits next to the machine, samples up to eight sensors at once and sends timestamped data to RotoAI Vision."
        crumbs={[{ label: "Products", href: "/products" }, { label: "RotoAI DAQ" }]}
        photo={media.daq}
        facts={[["8", "simultaneous channels"], ["10 kS/s", "maximum rate per channel"], ["±10 V", "input range"], ["USB + Wi-Fi", "connection to the PC"]]}
      />

      <Section title="RotoAI 8CH DAQ" intro="Eight sensors on one time base, sent to the PC by USB cable or Wi-Fi. The OLED display shows range, filter, mode, rate and buffer at the machine." split>
        <table className="w-full border-collapse border-t-2 border-navy-900">
          <caption className="sr-only">RotoAI 8CH DAQ specifications</caption>
          <tbody>
            {daqSpecs.map(([k, v]) => (
              <tr key={k} className="border-b border-navy-900/20">
                <th scope="row" className="w-2/5 py-3.5 pr-4 text-left align-top font-medium text-navy-800/80">{k}</th>
                <td className="py-3.5 text-navy-900">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section tone="mist" title="What you can connect" intro="Sensors depend on the machine. We help you choose them and decide where they go.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {daqSignals.map((x, i) => <Panel key={x.title} title={x.title} delay={i}>{x.copy}</Panel>)}
        </div>
        <p className="mt-10 text-navy-800/80">
          The DAQ works with <Link className="font-semibold text-magenta-700 underline" href="/products/vision">RotoAI Vision</Link> and can be deployed <Link className="font-semibold text-magenta-700 underline" href="/products/deployment">on-premise or connected</Link>.
        </p>
      </Section>

      <Section title="Already have NI hardware? Use RotoAI DAQ Reader" intro="Our acquisition software for National Instruments devices records vibration tests without any scripting.">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <ul className="space-y-4">{daqReaderFeatures.map((x) => <Check key={x}>{x}</Check>)}</ul>
          <Reveal as="figure" from="right" className="overflow-hidden rounded-2xl border border-navy-900/10">
            <Image src={media.daqReader.src} alt={media.daqReader.alt} width={1917} height={1018} sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto w-full" />
          </Reveal>
        </div>
      </Section>

      <Section tone="mist">
        <Reveal from="grow"><div className="grid items-center gap-8 rounded-3xl bg-navy-900 p-8 text-white sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl font-semibold tracking-tight">A next-generation DAQ is in development</h2>
            <p className="mt-3 max-w-2xl text-lg text-white/80">Tell us what you need from it, or ask to hear from us when it is ready. The 8CH DAQ is available now.</p>
          </div>
          <Button href="/contact?type=DAQ%2C%20next%20generation&interest=Next-generation%20DAQ" variant="light" className="lg:col-span-4 lg:justify-self-end">Ask about the next generation</Button>
        </div></Reveal>
      </Section>
      <CTA title="Find the right DAQ setup for your machine" label="Request an Enquiry" href="/contact?type=DAQ%2C%20first%20generation&interest=RotoAI%208CH%20DAQ" />
    </>
  );
}
