import { TimelineSection } from "@/components/home/timeline-section";
import { PageHeader } from "@/components/shared/page-header";
import { getMilestones } from "@/lib/queries/content";
import { createMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = createMetadata({
  title: "Trading Journey",
  description:
    "Six years from blown accounts to funded capital — the honest timeline, including the failures most traders hide.",
  path: "/journey",
});

export default async function JourneyPage() {
  const milestones = await getMilestones();

  return (
    <>
      <PageHeader
        eyebrow="Trading Journey"
        title="The road here was not a straight line"
        description="Most trading stories begin at the success. This one starts at the first blown account — because that's where the real lessons were."
      />
      <TimelineSection milestones={milestones} />
    </>
  );
}
