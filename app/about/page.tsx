import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { SectorExplorer } from "@/components/interactive";
import { CTA, Check, LogoList, PageHeader, Section } from "@/components/ui";
import { companyFacts, milestones, portfolio, team } from "@/lib/content";
import { media, photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "About Us",
  description: "RotoAI builds DAQ hardware and monitoring software for industrial machines, and works with companies as an engineering simulation partner.",
};

export default function About() {
  return (
    <>
      <PageHeader title="Engineers building tools for industrial machines" copy="RotoAI develops hardware and software for monitoring industrial equipment, and works with companies as an R&D partner for AI and engineering simulation." crumbs={[{ label: "About Us" }]} photo={photos.engineerLab} facts={companyFacts} />

      <Section title="From vibration research to working tools">
        <div className="grid gap-6 text-lg leading-relaxed text-navy-800/85 lg:grid-cols-2 lg:gap-12">
          <p>RotoAI grew out of vibration research at IIT Delhi. It began with a vibration-analysis tool written for India&apos;s space sector, which brought the physics of an engine&apos;s components into one model.</p>
          <p>Experts from MeitY Startup Hub and FITT, IIT Delhi saw the potential, and the company raised its first funding through TIDE 2.0 in 2024. Since then the work has widened from analysis software to our own DAQ hardware, condition monitoring and digital twins.</p>
        </div>
      </Section>

      <Section tone="mist" title="Why we start with physics">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="text-lg leading-relaxed text-navy-800/85">
              A machine-learning model is only as good as the data and assumptions behind it. We pair it with physics-based models, engineering simulation and measurements from our own DAQ, so every result can be traced back to how the machine actually works. That makes the output easier to trust when a maintenance or design decision rests on it.
            </p>
            <ul className="mt-8 space-y-4">
              {["DAQ hardware and software built in-house", "Simulation work in FEA, CFD and vibration analysis", "Results explained by physical causes, not only a model score", "An in-house motor and bearing test setup"].map((t) => <Check key={t}>{t}</Check>)}
            </ul>
          </div>
          <Reveal as="figure" from="right">
            <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-navy-950">
              <Image src={media.testRig.src} alt={media.testRig.alt} width={544} height={226} sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto w-full" />
            </div>
            <figcaption className="mt-3 text-sm text-navy-800/70">Our in-house motor and bearing setup, fitted with vibration and current sensors. This is where we test the DAQ and RotoAI Vision.</figcaption>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {[
            ["Vision", "Bring physics, home-grown hardware and AI together so that safety-critical machines are monitored with data people can rely on."],
            ["Mission", "Build monitoring technology in India that lets critical machines flag a failure before it happens."],
          ].map(([h, t]) => (
            <Reveal key={h} from={h === "Vision" ? "left" : "right"}>
              <div className={`h-full rounded-3xl p-8 sm:p-10 ${h === "Vision" ? "bg-navy-900 text-white" : "bg-magenta-800 text-white"}`}>
                <h2 className="font-semibold">{h}</h2>
                <p className="mt-4 font-display text-2xl font-medium leading-snug sm:text-3xl">{t}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="mist" title="The people behind RotoAI">
        <ul className="grid gap-5 lg:grid-cols-2">
          {team.map((m, i) => (
            <Reveal as="li" key={m.name} from={i ? "right" : "left"} className="grid gap-5 rounded-3xl border border-navy-900/15 bg-white p-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-7 sm:p-8">
              <Image src={m.photo} alt={m.name} width={400} height={400} sizes="176px" className="aspect-square w-44 rounded-2xl object-cover" />
              <div>
                <h3 className="font-display text-xl font-semibold text-navy-900">{m.name}</h3>
                <p className="mt-1 font-medium text-magenta-700">{m.role}</p>
                <p className="mt-3 leading-relaxed text-navy-800/85">{m.background}</p>
                <p className="mt-3 text-sm text-navy-800/75">{m.expertise.join(", ")}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section title="How we got here" split>
        <ol className="relative">
          <li aria-hidden className="draw-y absolute bottom-0 left-[5px] top-3 w-0.5 bg-navy-900/25" />
          {milestones.map((m) => (
            <Reveal as="li" from="right" key={m.title} className="relative pb-5 pl-10 last:pb-0">
              <span aria-hidden className="absolute left-0 top-8 h-3 w-3 bg-magenta-600" />
              <div className="lift rounded-2xl border border-navy-900/15 bg-white p-6">
              <p className="text-navy-800/80">{m.date}</p>
              <h3 className="mt-1 font-display text-xl font-semibold text-navy-900">{m.title}</h3>
              <p className="mt-2 leading-relaxed text-navy-800/80">{m.copy}</p>
            </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="mist" title="Sectors we serve">
        <Reveal from="grow"><SectorExplorer /></Reveal>
      </Section>

      <Section title="Institutions and programmes behind RotoAI">
        <LogoList items={[...portfolio.institutional, ...portfolio.ecosystem]} />
      </Section>
      <CTA title="Talk to the RotoAI team" label="Request an Enquiry" href="/contact" />
    </>
  );
}
