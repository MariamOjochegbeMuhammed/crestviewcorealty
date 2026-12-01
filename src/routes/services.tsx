import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/marketing-pages";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [
    { title: "Real Estate Services | Crestview & Co. Realty" },
    { name: "description", content: "Explore residential, commercial, development advisory and property management services from Crestview & Co. Realty." },
    { property: "og:title", content: "Real Estate Services | Crestview & Co. Realty" },
    { property: "og:description", content: "Thoughtful property advisory and management for each stage of the real estate journey." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ServicesPage,
});