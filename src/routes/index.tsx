import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/marketing-pages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Crestview & Co. Realty | Elevating Spaces. Anchoring Futures." },
      { name: "description", content: "Discover exceptional properties, considered investment guidance, and thoughtfully developed spaces with Crestview & Co. Realty." },
      { property: "og:title", content: "Crestview & Co. Realty | Elevating Spaces. Anchoring Futures." },
      { property: "og:description", content: "Discover exceptional properties and thoughtfully developed spaces designed for modern living." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
