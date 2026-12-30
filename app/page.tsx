import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import ProjectRail from "@/components/ProjectRail";
import Reveal from "@/components/Reveal";
import { SectorExplorer } from "@/components/interactive";
import { Check, CTA, LinkCue, LogoList, MediaCard, Panel, Section } from "@/components/ui";
import { benefits, companyFacts, daqSignals, deployments, portfolio, services, visionCapabilities, workflow } from "@/lib/content";
import { media, photos, type Photo } from "@/lib/media";

/** Headline figures from daqSpecs in lib/content.ts. */
const daqFacts = [
  ["8 channels", "sampled at the same time"],
  ["10 kS/s", "on every channel"],
  ["USB + Wi-Fi", "to a PC in the plant"],
  ["No internet", "needed to run on site"],
];

const stage: { photo: Photo; fill: string; tick: string; points: string[]; link: [string, string]; contain?: boolean }[] = [
  {
    photo: media.machines,
    fill: "bg-navy-900 text-white",
    tick: "[--tick:var(--color-magenta-400)]",
    points: daqSignals.map((s) => `${s.title}: ${s.copy.charAt(0).toLowerCase()}${s.copy.slice(1)}`),
    link: ["Predictive maintenance", "/services/predictive-maintenance"],
  },
  {
    photo: media.daq,
    fill: "bg-skyblue-200 text-navy-950",
    tick: "",
    points: ["Up to 8 analogue sensors, ±10 V input", "Up to 10 kS/s on every channel", "Continuous and instantaneous modes", "OLED display for range, rate and buffer"],
    link: ["See the RotoAI DAQ", "/products/daq"],
  },
  {
    photo: media.visionAnalytics,
    fill: "border border-navy-900/15 bg-white text-navy-900",
    tick: "",
    points: [...visionCapabilities[2].items.slice(0, 2), visionCapabilities[3].items[0], visionCapabilities[4].items[0]],
    link: ["See RotoAI Vision", "/products/vision"],
    contain: true,
  },
  {
    photo: media.visionDashboard,
    fill: "bg-magenta-800 text-white",
    tick: "[--tick:#fff]",
    points: [...visionCapabilities[1].items, visionCapabilities[5].items[0]],
    link: ["Talk to an engineer", "/contact?type=Predictive%20Maintenance"],
    contain: true,
  },
];

export default function Home() {
  return (
    <>
      <div>
        <section className="hero-pin bg-navy-950 text-white">
          <Container className="hero-back flex flex-col justify-between gap-10 py-10 lg:h-[calc(100svh-4rem)] lg:max-h-[52rem] lg:min-h-[35rem] lg:py-8">
            <div className="grid flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
              <Reveal from="left" className="lg:col-span-6">
                <h1 className="text-balance font-display text-[2.5rem] font-semibold leading-[1.03] tracking-tight sm:text-6xl xl:text-[3.9rem]">
                  <span className="whitespace-nowrap">Physics-based</span> AI for the machines your plant depends on
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
                  We combine engineering simulation, our own DAQ hardware and monitoring software to help industrial teams catch faults early and build better products.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="/contact?type=Engineering%20Services">Talk to an engineer</Button>
                  <Button href="/products" variant="light">See our products</Button>
                </div>
              </Reveal>
              <div className="relative aspect-[6/5] lg:col-span-6 lg:aspect-auto lg:h-full lg:max-h-[31rem]">
                <Reveal from="right" className="absolute inset-y-0 left-[14%] right-0">
                  <div className="hero-slow relative h-full overflow-hidden rounded-3xl">
                    <Image src={photos.hero.src} alt="" fill preload sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover object-[70%_center]" />
                  </div>
                </Reveal>
                <Reveal from="up" delay={3} className="absolute bottom-[6%] left-0 w-[58%]">
                  <div className="hero-fast overflow-hidden rounded-2xl border-4 border-navy-950 bg-white shadow-card">
                    <Image src={media.visionDashboard.src} alt={media.visionDashboard.alt} width={1920} height={1018} preload sizes="(min-width: 1024px) 26vw, 55vw" className="h-auto w-full" />
                  </div>
                </Reveal>
                <Reveal from="right" delay={5} className="absolute right-[5%] top-[6%] w-[36%]">
                  <div className="hero-fast overflow-hidden rounded-2xl border-4 border-navy-950 shadow-card">
                    <Image src={media.daq.src} alt={media.daq.alt} width={994} height={573} sizes="(min-width: 1024px) 17vw, 35vw" className="h-auto w-full" />
                  </div>
                </Reveal>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 lg:grid-cols-4">
              {daqFacts.map(([v, k]) => (
                <div key={v} className="bg-navy-900 px-5 py-4">
                  <dt className="font-display text-lg font-semibold sm:text-xl">{v}</dt>
                  <dd className="text-sm text-white/75">{k}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        <div className="relative z-10 rounded-t-3xl bg-white">
          <Container className="py-16 lg:py-24">
            <div className="mb-12 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
              <Reveal from="left" className="lg:col-span-6">
                <h2 className="text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight text-navy-900 sm:text-4xl">Engineering, hardware and software from one team</h2>
              </Reveal>
              <Reveal from="right" className="lg:col-span-6">
                <p className="text-lg leading-relaxed text-navy-800/80">The engineers who run your simulation also build the DAQ and the monitoring software. Take one part, or have it all set up together.</p>
              </Reveal>
            </div>
            <div className="grid gap-5 lg:grid-cols-12">
              <Reveal from="left" className="lg:col-span-7">
                <div className="grid h-full overflow-hidden rounded-3xl bg-navy-900 text-white sm:grid-cols-2">
                  <div className="flex flex-col p-7 sm:p-8">
                    <h3 className="font-display text-2xl font-semibold">Engineering services</h3>
                    <ul className="mt-6 flex-1 divide-y divide-white/15 border-y border-white/15">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} className="group block py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-magenta-400">
                            <span className="block font-semibold transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-2">{s.title}</span>
                            <span className="mt-1 block text-sm leading-relaxed text-white/75">{s.short}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link href="/services" className="mt-6 self-start py-1 font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white">All services</Link>
                  </div>
                  <div className="relative min-h-64 overflow-hidden">
                    <Image src={media.indoorUnit.src} alt={media.indoorUnit.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover object-left" />
                  </div>
                </div>
              </Reveal>
              <div className="lg:col-span-5">
                <MediaCard from="right" delay={1} href="/products/daq" photo={media.daq} title="RotoAI 8CH DAQ" copy="Our own data acquisition unit. It sits next to the machine, samples up to eight sensors at once and timestamps every reading." cta="See the specification" />
              </div>
              <div className="lg:col-span-4"><MediaCard href="/products/vision" photo={media.visionDashboard} title="RotoAI Vision" copy="Live values, spectra, trends and fault alerts, on a layout of your own machine." cta="See the software" /></div>
              <div className="lg:col-span-4"><MediaCard delay={1} href="/products/digital-twin" photo={media.twinPump} title="Digital twins" copy="A physics model of the machine, checked against how it actually runs." cta="How the twin works" /></div>
              <div className="lg:col-span-4"><MediaCard delay={2} href="/products/setup" photo={media.testRig} title="Set up in your plant" copy="Sensors, DAQ and a laptop. We help with installation and the first recording." cta="See a local setup" /></div>
            </div>
          </Container>
        </div>
      </div>

      <Section tone="mist" title="From machine to decision" intro="How a reading on the shop floor turns into a maintenance decision, step by step.">
        <ol className="pile space-y-5" style={{ "--n": workflow.length } as React.CSSProperties}>
          {workflow.map((w, i) => {
            const s = stage[i];
            return (
              <li key={w.step} style={{ "--i": i } as React.CSSProperties}>
                <div className={`grid overflow-hidden rounded-3xl shadow-card lg:grid-cols-12 ${s.fill}`}>
                  <div className="flex flex-col p-7 sm:p-10 lg:col-span-5 lg:py-8">
                    <h3 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{w.step}</h3>
                    <p className="mt-4 text-lg leading-relaxed">{w.copy}</p>
                    <ul className={`mt-6 space-y-2.5 ${s.tick}`}>{s.points.map((x) => <Check key={x}>{x}</Check>)}</ul>
                    <Link href={s.link[1]} className="mt-auto self-start pt-6 font-semibold underline decoration-current/40 underline-offset-4 hover:decoration-current">{s.link[0]}</Link>
                  </div>
                  <div className="relative aspect-[16/10] lg:col-span-7 lg:aspect-auto">
                    <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className={s.contain ? "object-cover object-left-top lg:rounded-tl-2xl" : "object-cover"} />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section title="Why we start with physics" intro="A machine-learning model is only as good as the data behind it. We pair it with physics-based models and our own measurements, so every result can be traced back to how the machine works.">
        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal from="left" as="figure" className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-navy-900 text-white">
              <div className="relative min-h-56 flex-1"><Image src={media.testRig.src} alt={media.testRig.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" /></div>
              <figcaption className="p-6 leading-relaxed text-white/85">Our in-house motor and bearing setup, where we test the DAQ and RotoAI Vision.</figcaption>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {benefits.map((b, i) => (
              <Panel key={b.title} title={b.title} from="right" delay={i} tone={i === 0 ? "sky" : "white"} className={i === 0 ? "sm:col-span-2" : ""}>{b.copy}</Panel>
            ))}
            <Reveal from="right" delay={3} className="sm:col-span-2">
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-navy-900/15 sm:grid-cols-4">
                {companyFacts.map(([v, k]) => (
                  <div key={k} className="flex flex-col-reverse justify-end bg-mist-100 p-5">
                    <dt className="mt-1 text-sm text-navy-800/80">{k}</dt>
                    <dd className="font-display text-xl font-semibold text-navy-900">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </Section>

      <ProjectRail title="Selected projects" action={<Button href="/case-studies" variant="light">All case studies</Button>} />

      <Section title="Sectors we serve" intro="The same physics applies wherever a shaft turns, a structure carries load or air has to move.">
        <Reveal from="grow"><SectorExplorer /></Reveal>
      </Section>

      <Section tone="mist" title="Keep the data in the plant, or see it from anywhere" intro="Both options use the same DAQ. The choice changes how data travels and who can see it.">
        <div className="grid gap-5 lg:grid-cols-2">
          {deployments.map((d, i) => (
            <Reveal key={d.id} from={i ? "right" : "left"}>
              <Link href="/products/deployment" className={`lift group flex h-full flex-col rounded-3xl p-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta-600 sm:p-10 ${i ? "bg-navy-900 text-white [--tick:var(--color-magenta-400)]" : "border border-navy-900/15 bg-white text-navy-900"}`}>
                <p className="font-medium opacity-80">{d.label}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">{d.headline}</h3>
                <p className="mt-4 leading-relaxed opacity-90">{d.chain.join(" → ")}</p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">{d.points.slice(0, 6).map((p) => <Check key={p}>{p}</Check>)}</ul>
                <span className="mt-auto pt-8">{i ? <span className="font-semibold underline decoration-white/40 underline-offset-4 group-hover:decoration-white">Compare the two</span> : <LinkCue>Compare the two</LinkCue>}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Institutions and programmes behind RotoAI" intro="RotoAI works out of the Research and Innovation Park at IIT Delhi, with support from these institutions and programmes.">
        <LogoList items={[...portfolio.institutional, ...portfolio.ecosystem]} />
      </Section>

      <CTA title="Have a design to validate or a machine to monitor?" label="Request an Enquiry" href="/contact" />
    </>
  );
}
