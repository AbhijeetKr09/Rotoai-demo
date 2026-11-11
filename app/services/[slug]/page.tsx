import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssetSlot, Check, CTA, PageHeader, Section } from "@/components/ui";
import { services } from "@/lib/content";
import { servicePhotos } from "@/lib/placeholders";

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
      <PageHeader eyebrow="Service" title={s.title} copy={s.intro} crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]} photo={servicePhotos[s.slug]} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="space-y-10">
            {s.groups.map((g) => (
              <div key={g.heading}>
                <h2 className="font-display text-xl font-bold text-navy-900">{g.heading}</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {g.items.map((i) => <Check key={i}>{i}</Check>)}
                </ul>
              </div>
            ))}
            {s.note && <p className="rounded-xl border border-navy-900/15 bg-mist-100 p-4 text-sm text-navy-800/80">{s.note}</p>}
          </div>
          <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <AssetSlot className="aspect-[4/5]" photo={servicePhotos[s.slug]} label="Project visual for this service" hint="" />
          </div>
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
