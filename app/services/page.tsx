import type { Metadata } from "next";
import { CTA, MediaCard, PageHeader, Section } from "@/components/ui";
import { services } from "@/lib/content";
import { photos, servicePhotos } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Engineering Services",
  description:
    "Engineering simulation, rotordynamics and predictive maintenance for products and industrial machines.",
};

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Engineering services for products and industrial systems"
        copy="Simulation, vibration analysis and condition monitoring, carried out by the same engineers who build our hardware and software."
        crumbs={[{ label: "Services" }]}
        photo={photos.engineersSite}
      />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <MediaCard key={s.slug} as="h2" href={`/services/${s.slug}`} photo={servicePhotos[s.slug]} title={s.title} copy={s.short} cta="Read more" />
          ))}
        </div>
      </Section>
      <CTA title="Tell us what you need to solve" label="Request an Enquiry" href="/contact?type=Engineering%20Services" />
    </>
  );
}
