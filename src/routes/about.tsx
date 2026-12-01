import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/marketing-pages";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Crestview & Co. Realty | Our Philosophy" },
    { name: "description", content: "Meet Crestview & Co. Realty and discover the principles behind our thoughtful, transparent real estate approach." },
    { property: "og:title", content: "About Crestview & Co. Realty" },
    { property: "og:description", content: "Our approach to thoughtful property experiences, transparency and lasting places." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});