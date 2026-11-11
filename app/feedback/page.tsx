import type { Metadata } from "next";
import { FeedbackForm } from "@/components/Forms";
import { PageHeader, Section } from "@/components/ui";
import { photos } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Share feedback about RotoAI products, software, installation and services.",
};

export default function Feedback() {
  return (
    <>
      <PageHeader eyebrow="Feedback" title="Tell us how we are doing" copy="Tell us what worked and what did not, on our products, software, installation or services. We never publish feedback without your permission." crumbs={[{ label: "Feedback" }]} photo={photos.engineersSite} />
      <Section tone="mist">
        <div className="max-w-3xl"><FeedbackForm /></div>
      </Section>
    </>
  );
}
