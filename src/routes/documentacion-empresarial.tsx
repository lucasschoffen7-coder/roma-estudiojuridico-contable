import { createFileRoute } from "@tanstack/react-router";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { getServiceBySlug, buildServiceJsonLd } from "@/lib/services-data";

const service = getServiceBySlug("documentacion-empresarial");
if (!service) throw new Error("Service not found");

export const Route = createFileRoute("/documentacion-empresarial")({
  component: () => <ServiceDetailPage service={service} />,
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: `${service.title} – ROMA Estudio Jurídico-Contable` },
      { name: "description", content: service.longSubtitle },
      { property: "og:title", content: `${service.title} – ROMA` },
      { property: "og:description", content: service.longSubtitle },
      { property: "og:url", content: service.path },
    ],
    links: [{ rel: "canonical", href: service.path }],
    scripts: buildServiceJsonLd(service),
  }),
});
