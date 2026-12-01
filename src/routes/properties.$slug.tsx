import { createFileRoute } from "@tanstack/react-router";
import { PropertyDetailPage } from "@/components/detail-pages";
import { propertyListings } from "@/lib/crestview-content";

export const Route = createFileRoute("/properties/$slug")({
  head: ({ params }) => {
    const property = propertyListings.find((item) => item.slug === params.slug);
    const title = property ? `${property.title} Visual Reference | Crestview & Co. Realty` : "Property Reference | Crestview & Co. Realty";
    const description = property ? `Illustrative ${property.type.toLowerCase()} architecture visual from the ${property.development.title} development brief. Not an available listing.` : "Explore illustrative property references from Crestview & Co. Realty.";
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: PropertyRoute,
});

function PropertyRoute() {
  const { slug } = Route.useParams();
  return <PropertyDetailPage slug={slug} />;
}