import { createFileRoute } from "@tanstack/react-router";
import { InsightsPage } from "@/components/marketing-pages";

export const Route = createFileRoute("/insights")({
  head: () => ({ meta: [
    { title: "Insights & Reading Room | Crestview & Co. Realty" },
    { name: "description", content: "Considered property reading and clearly labelled editorial previews from Crestview & Co. Realty." },
    { property: "og:title", content: "Insights & Reading Room | Crestview & Co. Realty" },
    { property: "og:description", content: "Practical, considered reading for property conversations. Editorial previews are not published company research." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: InsightsPage,
});