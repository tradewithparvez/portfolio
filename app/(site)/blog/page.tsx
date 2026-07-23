import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { ArticleCard } from "@/components/shared/article-card";
import { Reveal } from "@/components/motion/reveal";
import { getBlogPosts } from "@/lib/queries/content";
import { createMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = createMetadata({
  title: "Blog",
  description:
    "Essays on trading psychology, risk management and the craft of building consistency — from a documented, funded trader.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getBlogPosts(30);

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Notes from the desk"
        description="Psychology, risk, process. The things that actually move the needle — written down as they're learned, not after they're polished."
      />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.id} delay={Math.min(i, 5) * 0.06}>
              <ArticleCard article={post} basePath="/blog" />
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
