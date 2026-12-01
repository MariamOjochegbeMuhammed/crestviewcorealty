import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/detail-pages";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact & Private Consultation | Crestview & Co. Realty" },
    { name: "description", content: "Contact Crestview & Co. Realty or prepare a private consultation request using the supplied company contact details." },
    { property: "og:title", content: "Contact Crestview & Co. Realty" },
    { property: "og:description", content: "Start a conversation about property, services or a private consultation." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});