import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/detail-pages";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy | Crestview & Co. Realty" },
    { name: "description", content: "How the current Crestview & Co. Realty website handles information entered into its forms." },
    { property: "og:title", content: "Privacy Policy | Crestview & Co. Realty" },
    { property: "og:description", content: "A clear explanation of the current website’s email-draft enquiry flow." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PrivacyRoute,
});

function PrivacyRoute() {
  return <LegalPage kind="privacy" />;
}