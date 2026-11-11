import type { Metadata } from "next";
import Image from "next/image";
import { CTA, Check, LogoList, PageHeader, PhotoTiles, Section } from "@/components/ui";
import { industries, portfolio } from "@/lib/content";
import { industryPhotos, media, photos } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "About Us",
  description: "RotoAI builds DAQ hardware and monitoring software for industrial machines, and works with companies as an engineering simulation partner.",
};

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About RotoAI" title="Engineers building tools for industrial machines" copy="RotoAI develops hardware and software for monitoring industrial equipment, and works with companies as an R&D partner for AI and engineering simulation. We have been at it since 2024." crumbs={[{ label: "About Us" }]} photo={photos.engineerLab} />

      <Section eyebrow="Our approach" title="Why we start with physics">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="text-lg leading-relaxed text-navy-800/85">
              A machine-learning model is only as good as the data and assumptions behind it. We pair it with physics-based models, engineering simulation and measurements from our own DAQ, so every result can be traced back to how the machine actually works. That makes the output easier to trust when a maintenance or design decision rests on it.
            </p>
            <ul className="mt-8 space-y-4">
              {["DAQ hardware and software built in-house", "Simulation work in FEA, CFD and rotordynamics", "Projects across six industrial sectors", "An in-house motor and bearing test setup"].map((t) => <Check key={t}>{t}</Check>)}
            </ul>
          </div>
          <figure>
            <div className="overflow-hidden rounded-2xl border border-navy-900/10 bg-navy-950">
              <Image src={media.testRig.src} alt={media.testRig.alt} width={544} height={226} sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto w-full" />
            </div>
            <figcaption className="mt-3 text-sm text-navy-800/70">Our in-house motor and bearing setup, fitted with vibration and current sensors. This is where we test the DAQ and RotoAI Vision.</figcaption>
          </figure>
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-navy-900/10 bg-white p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-wider text-magenta-700">01</p>
            <h2 className="mt-4 font-display text-2xl font-bold text-navy-900">Vision</h2>
            <p className="mt-3 text-lg leading-relaxed text-navy-800/85">Bring physics, home-grown hardware and AI together so that safety-critical machines are monitored with data people can rely on.</p>
          </div>
          <div className="rounded-2xl border border-navy-900/10 bg-white p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-wider text-magenta-700">02</p>
            <h2 className="mt-4 font-display text-2xl font-bold text-navy-900">Mission</h2>
            <p className="mt-3 text-lg leading-relaxed text-navy-800/85">Build monitoring technology in India that lets critical machines flag a failure before it happens.</p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Industries" title="Where our work is used">
        <PhotoTiles items={industries.map((i) => ({ label: i, photo: industryPhotos[i] }))} />
      </Section>

      <Section tone="mist" eyebrow="Supported by" title="Institutions and programmes behind RotoAI">
        <LogoList items={[...portfolio.institutional, ...portfolio.ecosystem]} />
      </Section>
      <CTA title="Talk to the RotoAI team" label="Request an Enquiry" href="/contact" />
    </>
  );
}
