import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AssetSlot, CTA, PageHeader, Section } from "@/components/ui";
import { daqComparison, daqGen1Specs } from "@/lib/content";
import { media } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "RotoAI DAQ",
  description: "The RotoAI 8-channel DAQ captures vibration, current, temperature and pressure signals for condition monitoring. A next-generation unit is in development.",
};

export default function Daq() {
  return (
    <>
      <PageHeader
        eyebrow="Product"
        title="RotoAI DAQ, data acquisition built for condition monitoring"
        copy="A compact unit that sits next to the machine, samples up to eight sensors at once and sends timestamped data to RotoAI Vision."
        crumbs={[{ label: "Products", href: "/products" }, { label: "RotoAI DAQ" }]}
        photo={media.machines}
      />

      <Section eyebrow="First generation" title="RotoAI 8CH DAQ">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">First-generation RotoAI 8CH DAQ specifications</caption>
              <tbody>
                {daqGen1Specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-navy-900/10">
                    <th scope="row" className="w-2/5 py-3 pr-4 text-left font-medium text-navy-800/70">{k}</th>
                    <td className="py-3 font-mono text-navy-900">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-navy-800/60">Specifications from the RotoAI product deck. Sensor compatibility and certifications are being confirmed.</p>
          </div>
          <div className="space-y-4">
            <figure className="grid place-items-center overflow-hidden rounded-2xl border border-navy-900/10 bg-linear-to-br from-navy-900 to-navy-950 p-6 sm:p-10">
              <Image src={media.daq.src} alt={media.daq.alt} width={305} height={197} sizes="420px" className="h-auto w-full max-w-[420px] rounded-xl shadow-[0_24px_50px_-20px_rgba(0,0,0,0.7)]" />
            </figure>
            <ul className="grid grid-cols-2 gap-3 text-sm">
              {[["OLED display", "Shows transmission status at a glance"], ["Wired + wireless", "USB cable or Wi-Fi to the PC"]].map(([t, c]) => (
                <li key={t} className="rounded-xl border border-navy-900/10 bg-mist-50 p-4"><p className="font-semibold text-navy-900">{t}</p><p className="mt-1 text-navy-800/70">{c}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="mist" eyebrow="Next generation" title="Next-generation RotoAI DAQ">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-xl border border-magenta-600 bg-white p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-magenta-700">Under development</p>
            <p className="mt-3 text-navy-800/85">
              The next-generation DAQ is in development. Specifications, photos and availability will go up here once they are final.
            </p>
            <p className="mt-4 text-sm text-navy-800/70">Want early details? Send an enquiry and we will keep you posted.</p>
            <Link href="/contact?type=DAQ%2C%20next%20generation&interest=Next-generation%20DAQ" className="mt-6 inline-flex rounded-full bg-magenta-600 px-5 py-3 text-sm font-semibold text-white hover:bg-magenta-700">Ask about the next generation</Link>
          </div>
          <AssetSlot className="min-h-56" label="Next-generation DAQ" hint="Photos and datasheets will be added at launch." />
        </div>
      </Section>

      <Section eyebrow="Comparison" title="First generation vs next generation">
        <div className="overflow-x-auto rounded-xl border border-navy-900/15">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
            <caption className="sr-only">DAQ comparison</caption>
            <thead className="bg-mist-100 text-navy-900">
              <tr>
                <th scope="col" className="p-3 font-semibold">Feature</th>
                <th scope="col" className="p-3 font-semibold">First generation (8CH)</th>
                <th scope="col" className="p-3 font-semibold">Next generation</th>
              </tr>
            </thead>
            <tbody>
              {daqComparison.map((r) => (
                <tr key={r.feature} className="border-t border-navy-900/10">
                  <th scope="row" className="p-3 font-medium text-navy-800/80">{r.feature}</th>
                  <td className="p-3 font-mono text-navy-900">{r.gen1}</td>
                  <td className={`p-3 font-mono ${r.next === "To be announced" ? "text-navy-800/50" : "text-magenta-800"}`}>{r.next}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-navy-800/80">
          The DAQ works with <Link className="font-semibold text-magenta-700 underline" href="/products/vision">RotoAI Vision</Link> and can be deployed <Link className="font-semibold text-magenta-700 underline" href="/products/deployment">on-premise or connected</Link>.
        </p>
      </Section>
      <CTA title="Find the right DAQ setup for your machine" label="Request an Enquiry" href="/contact?type=DAQ%2C%20first%20generation&interest=RotoAI%208CH%20DAQ" />
    </>
  );
}
