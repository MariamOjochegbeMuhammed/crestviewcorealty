import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/detail-pages";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Terms and Conditions | Crestview & Co. Realty" },
    { name: "description", content: "Important context for illustrative property and project information shown on the Crestview & Co. Realty website." },
    { property: "og:title", content: "Terms and Conditions | Crestview & Co. Realty" },
    { property: "og:description", content: "Read the terms and context for information on this real estate website." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: TermsRoute,
});

function TermsRoute() {
  return <LegalPage kind="terms" />;
}