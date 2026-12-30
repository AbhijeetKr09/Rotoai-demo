import type { Metadata } from "next";
import Image from "next/image";
import { Check, CTA, MediaFrame, PageHeader, Panel, Section } from "@/components/ui";
import Reveal from "@/components/Reveal";
import BeamModel from "@/components/BeamModel";
import { TwinFlow } from "@/components/interactive";
import { beamTwin } from "@/lib/content";
import { media } from "@/lib/media";

export const metadata: Metadata = {
  title: "Digital Twin Technology",
  description: "A physics-based model of your machine, kept in line with measured behaviour using physics-informed neural networks.",
};

export default function Twin() {
  return (
    <>
      <PageHeader title="A model of your machine, checked against the real thing" copy="A digital twin pairs a physics-based model with live measurements, so you can see exactly where the machine has started to drift from how it should behave." crumbs={[{ label: "Products", href: "/products" }, { label: "Digital Twin" }]} photo={media.twinPump} />
      <Section title="How the twin works" intro="Six steps, from a first model to one that follows the real machine."><Reveal from="grow"><TwinFlow /></Reveal></Section>
      <Section
        id="cantilever-beam"
        tone="mist"
        title="A working twin of a cantilever beam"
        intro="Our own demonstrator: a steel ruler clamped at one end, one strain gauge, the RotoAI DAQ and a finite-element model. Load the ruler and the twin on screen bends with it."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {beamTwin.modes.map((m, i) => <Panel key={m.title} title={m.title} delay={i}>{m.copy}</Panel>)}
        </div>
        <Reveal from="grow" className="mt-5"><BeamModel /></Reveal>
        <figure className="mt-5">
          <div className="rounded-2xl border border-navy-900/10 bg-white p-4 sm:p-8">
            <Image src={media.beamFem.src} alt={media.beamFem.alt} width={1632} height={586} sizes="(min-width: 1280px) 1200px, 100vw" className="mx-auto h-auto w-full max-w-5xl" />
          </div>
          <figcaption className="mt-3 text-sm text-navy-800/70">The model&apos;s view with 50 g on the hook. Numbers under the beam are ruler marks in centimetres.</figcaption>
        </figure>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {([["The setup", beamTwin.specs], ["With 50 g on the hook", beamTwin.results]] as const).map(([heading, rows]) => (
            <Reveal key={heading} from={heading === "The setup" ? "left" : "right"} className="rounded-2xl border border-navy-900/15 bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-navy-900">{heading}</h3>
              <table className="mt-4 w-full text-sm">
                <tbody>
                  {rows.map(([k, v]) => (
                    <tr key={k} className="border-b border-navy-900/10">
                      <th scope="row" className="w-2/5 py-3 pr-4 text-left align-top font-medium text-navy-800/70">{k}</th>
                      <td className="py-3 text-navy-900">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-navy-800/75">The model uses the ruler&apos;s dimensions, handbook steel properties and an assumed near-rigid clamp, and is not fitted to these measurements. The measured value varies with how the clamp grips each time, which is the kind of difference a twin is there to show.</p>
      </Section>
      <Section title="What it covers" split>
        <MediaFrame className="aspect-[16/9]" photo={media.pumpCfd} />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {["Virtual system replication", "Rotordynamic analysis", "Vibration analysis", "Performance analytics", "Predictive diagnostics", "Operational optimisation"].map((i) => <Check key={i}>{i}</Check>)}
        </ul>
      </Section>
      <CTA title="Discuss a digital twin for your asset" label="Request an Enquiry" href="/contact?type=Digital%20Twin" />
    </>
  );
}
