import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { ArticleCard } from "@/components/shared/article-card";
import { Reveal } from "@/components/motion/reveal";
import { getResearchArticles } from "@/lib/queries/content";
import { createMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = createMetadata({
  title: "Research",
  description:
    "Data-driven trading research: setup statistics, prop firm rule analysis and backtested models from a documented sample.",
  path: "/research",
});

export default async function ResearchPage() {
  const articles = await getResearchArticles(30);

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="The numbers behind the process"
        description="Long-form, data-first pieces: setup statistics from hundreds of logged trades, prop firm rule comparisons and backtests you can replicate."
      />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, i) => (
            <Reveal as="li" key={article.id} delay={Math.min(i, 5) * 0.06}>
              <ArticleCard article={article} basePath="/research" />
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
