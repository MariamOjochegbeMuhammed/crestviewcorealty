import { createFileRoute } from "@tanstack/react-router";
import { PropertiesPage } from "@/components/marketing-pages";

export const Route = createFileRoute("/properties")({
  head: () => ({ meta: [
    { title: "Property References | Crestview & Co. Realty" },
    { name: "description", content: "Explore clearly labelled architectural visual references based on the Crestview & Co. Realty development brief." },
    { property: "og:title", content: "Property References | Crestview & Co. Realty" },
    { property: "og:description", content: "Search illustrative architectural references; no individual property listings or prices have been supplied." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PropertiesPage,
});