import { createFileRoute } from "@tanstack/react-router";
import { ArticleDetailPage } from "@/components/detail-pages";
import { editorialArticles } from "@/lib/crestview-content";

export const Route = createFileRoute("/insights/$slug")({
  head: ({ params }) => {
    const article = editorialArticles.find((item) => item.slug === params.slug);
    const title = article ? `${article.title} | Crestview & Co. Realty` : "Editorial Preview | Crestview & Co. Realty";
    const description = article ? article.excerpt : "Read a clearly labelled editorial preview from Crestview & Co. Realty.";
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: ArticleRoute,
});

function ArticleRoute() {
  const { slug } = Route.useParams();
  return <ArticleDetailPage slug={slug} />;
}