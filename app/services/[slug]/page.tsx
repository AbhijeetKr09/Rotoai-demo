import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, CTA, MediaCard, PageHeader, Panel, ProjectCards, Section } from "@/components/ui";
import { serviceProjects, services } from "@/lib/content";
import { productPhotos, servicePhotos } from "@/lib/media";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s?.title ?? "Service", description: s?.short };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <>
      <PageHeader title={s.title} copy={s.intro} crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]} photo={servicePhotos[s.slug]} morph={`service-${s.slug}`} />
      <Section>
        <div className={`grid gap-5 ${s.groups.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {s.groups.map((g, i) => (
            <Panel key={g.heading} as="h2" title={g.heading} delay={i % 2} tone={i === 0 ? "sky" : "white"}>
              <ul className={`mt-1 grid gap-3 sm:grid-cols-2 ${s.groups.length > 1 ? "" : "lg:grid-cols-3"}`}>{g.items.map((x) => <Check key={x}>{x}</Check>)}</ul>
            </Panel>
          ))}
        </div>
        {s.note && <p className="mt-8 max-w-2xl text-navy-800/80">{s.note}</p>}
      </Section>
      <Section tone="mist" title="Related projects">
        <ProjectCards slugs={serviceProjects[s.slug]} />
      </Section>
      <Section title="The tools behind it" intro="We measure and analyse with hardware and software we build ourselves.">
        <div className="grid gap-5 sm:grid-cols-2">
          <MediaCard from="left" href="/products/daq" photo={productPhotos.daq} title="RotoAI 8CH DAQ" copy="Eight channels at once, up to 10 kS/s on each, over USB or Wi-Fi." cta="See the DAQ" />
          <MediaCard from="right" href="/products/vision" photo={productPhotos.vision} title="RotoAI Vision" copy="Live values, spectra, bearing-fault markers and PDF reports." cta="See the software" />
        </div>
      </Section>
      <CTA
        title="Tell us what you need to solve"
        label="Request an Enquiry"
        href={`/contact?type=${encodeURIComponent(s.enquiryValue)}&interest=${encodeURIComponent(s.title)}`}
      />
    </>
  );
}
