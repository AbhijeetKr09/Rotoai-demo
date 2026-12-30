import type { Metadata } from "next";
import { CTA, MediaCard, PageHeader, ProjectCards, Section } from "@/components/ui";
import { services } from "@/lib/content";
import { photos, servicePhotos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Engineering Services",
  description:
    "Engineering simulation, vibration analysis and predictive maintenance for products and industrial machines.",
};

export default function Services() {
  return (
    <>
      <PageHeader
        title="Engineering services for products and industrial systems"
        copy="Simulation, vibration analysis and condition monitoring, carried out by the same engineers who build our hardware and software."
        crumbs={[{ label: "Services" }]}
        photo={photos.engineersSite}
        facts={[["FEA", "structural, thermal and fatigue"], ["CFD", "airflow, pressure and heat"], ["Vibration analysis", "critical speeds and stability"], ["Monitoring", "vibration, current and temperature"]]}
      />
      <Section>
        <div className="space-y-6">
          {services.map((s, i) => (
            <MediaCard key={s.slug} as="h2" wide flip={i % 2 === 1} from={i % 2 ? "right" : "left"} href={`/services/${s.slug}`} photo={servicePhotos[s.slug]} morph={`service-${s.slug}`} title={s.title} copy={s.short} cta="See what this covers">
              <ul className="mt-5 space-y-1.5 text-navy-800/80">
                {(s.groups.length > 1 ? s.groups.slice(0, 3).map((g) => g.heading) : s.groups[0].items.slice(0, 3)).map((x) => <li key={x}>{x}</li>)}
              </ul>
            </MediaCard>
          ))}
        </div>
      </Section>
      <Section tone="mist" title="What the work looks like" intro="A few of the projects our engineers have worked on.">
        <ProjectCards slugs={["pump-line-condition-monitoring", "hvac-airflow-simulation", "rotating-components-optimisation"]} />
      </Section>
      <CTA title="Tell us what you need to solve" label="Request an Enquiry" href="/contact?type=Engineering%20Services" />
    </>
  );
}
