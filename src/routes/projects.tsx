import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/marketing-pages";

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [
    { title: "Developments & Projects | Crestview & Co. Realty" },
    { name: "description", content: "Explore The Aurelia Residences, Vanguard Tech & Trade Hub and Meadowbrook Eco-Villas using supplied project details." },
    { property: "og:title", content: "Developments & Projects | Crestview & Co. Realty" },
    { property: "og:description", content: "Three developments with supplied locations, specifications and status, shown with clearly labelled illustrative images." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ProjectsPage,
});