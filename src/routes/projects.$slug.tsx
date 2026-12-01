import { createFileRoute } from "@tanstack/react-router";
import { ProjectDetailPage } from "@/components/detail-pages";
import { projects } from "@/lib/crestview-content";

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    const title = project ? `${project.title} | Crestview & Co. Realty` : "Project Details | Crestview & Co. Realty";
    const description = project ? `${project.status} ${project.category.toLowerCase()} development in ${project.location}. View supplied details and illustrative architectural references.` : "Explore project details and visual references from Crestview & Co. Realty.";
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: ProjectRoute,
});

function ProjectRoute() {
  const { slug } = Route.useParams();
  return <ProjectDetailPage slug={slug} />;
}