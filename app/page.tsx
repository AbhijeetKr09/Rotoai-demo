import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import { CTA, Eyebrow, LogoList, MediaCard, PhotoTiles, Section } from "@/components/ui";
import { benefits, caseStudies, industries, portfolio, workflow } from "@/lib/content";
import { caseStudyPhotos, industryPhotos, media, photos } from "@/lib/placeholders";

/** Facts from the first-generation DAQ spec sheet (lib/content.ts). */
const daqFacts = [
  ["8", "simultaneous input channels"],
  ["10 kS/s", "maximum acquisition rate"],
  ["USB + Wi-Fi", "wired and wireless transfer"],
  ["2 modes", "on-premise or connected deployment"],
];

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <Image src={photos.hero.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950 via-navy-950/85 to-navy-950/30" />
        <span className="absolute right-4 top-4 rounded-md bg-navy-950/85 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-white/85">
          Placeholder photo
        </span>
        <Container className="flex min-h-[min(74svh,660px)] flex-col justify-center py-20 lg:py-28">
          <Eyebrow dark>RotoAI Pvt. Ltd.</Eyebrow>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Physics-based AI for the machines your plant depends on
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            We combine engineering simulation, our own DAQ hardware and monitoring software to help industrial teams catch faults early and build better products.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/services" variant="primary" arrow>Our services</Button>
            <Button href="/products" variant="outline" arrow>Our products</Button>
            <Link href="/contact?type=Engineering%20Services" className="px-2 py-3 text-sm font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline">
              Talk to an engineer
            </Link>
          </div>
        </Container>
        <div className="border-t border-white/10 bg-navy-950/70">
          <Container>
            <p className="pt-5 font-mono text-[11px] uppercase tracking-wider text-white/50">RotoAI 8CH DAQ, first generation</p>
            <dl className="grid grid-cols-2 gap-y-5 py-5 lg:grid-cols-4">
              {daqFacts.map(([v, k]) => (
                <div key={k} className="pr-4">
                  <dt className="sr-only">{k}</dt>
                  <dd className="font-display text-2xl font-bold sm:text-3xl">{v}</dd>
                  <dd className="mt-1 text-sm text-white/60">{k}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </div>
      </section>

      <Section eyebrow="What we do" title="Two ways to work with us">
        <div className="grid gap-6 md:grid-cols-2">
          <MediaCard
            href="/services"
            photo={media.pumpCfd}
            title="Engineering services"
            copy="Simulation, design improvement, vibration analysis and predictive maintenance, carried out by engineers who also build the hardware and software."
            cta="Explore services"
            tall
          />
          <MediaCard
            href="/products"
            photo={media.visionDashboard}
            title="Products and technology"
            copy="The RotoAI 8-channel DAQ, RotoAI Vision monitoring software and digital twin technology, all designed and built in India."
            cta="Explore products"
            tall
          />
        </div>
      </Section>

      <Section tone="navy" eyebrow="How it works" title="From machine to decision" intro="How a reading on the shop floor turns into a maintenance decision.">
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((w, i) => {
            const ours = i === 1 || i === 2;
            return (
              <li key={w.step} className="flex flex-col bg-navy-950 p-7">
                <span className={`font-mono text-sm ${ours ? "text-magenta-300" : "text-white/40"}`}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 font-display text-2xl font-bold">{w.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{w.copy}</p>
                {ours && <p className="mt-auto pt-6 text-xs font-semibold uppercase tracking-wider text-magenta-300">RotoAI</p>}
              </li>
            );
          })}
        </ol>
      </Section>

      <Section eyebrow="Why it matters" title="What changes for your team">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-navy-100 lg:order-last">
            <Image src={media.visionAnnotated.src} alt={media.visionAnnotated.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-left-top" />
          </figure>
          <ol className="divide-y divide-navy-900/10">
            {benefits.map((b, i) => (
              <li key={b.title} className="grid grid-cols-[3rem_1fr] gap-4 py-7 first:pt-0 last:pb-0">
                <span className="font-mono text-sm text-magenta-700">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-navy-900">{b.title}</h3>
                  <p className="mt-2 text-navy-800/75">{b.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="mist" eyebrow="Industries" title="Where our work is used">
        <PhotoTiles items={industries.map((i) => ({ label: i, photo: industryPhotos[i] }))} />
      </Section>

      <Section
        eyebrow="Featured projects"
        title="Selected projects"
        action={<Button href="/case-studies" variant="outlineDark" arrow>All case studies</Button>}
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {caseStudies.map((c) => (
            <MediaCard key={c.slug} href={`/case-studies/${c.slug}`} photo={caseStudyPhotos[c.slug]} kicker={c.method} title={c.title} cta="Read case study" />
          ))}
        </div>
      </Section>

      <Section tone="mist" eyebrow="Supported by" title="Institutions and programmes behind RotoAI" intro="RotoAI works out of the Research and Innovation Park at IIT Delhi, with support from these institutions and programmes.">
        <LogoList items={[...portfolio.institutional, ...portfolio.ecosystem]} />
      </Section>

      <CTA title="Have a design to validate or a machine to monitor?" label="Request an Enquiry" href="/contact" />
    </>
  );
}
