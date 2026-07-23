import { ArticleForm } from "@/components/admin/article-form";

export const dynamic = "force-dynamic";

export default function NewArticlePage() {
  return (
    <div className="max-w-3xl">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">New article</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          The slug is generated from the title on save. Published articles
          appear on the site within a few minutes (ISR); drafts stay private.
        </p>
      </header>
      <ArticleForm />
    </div>
  );
}
