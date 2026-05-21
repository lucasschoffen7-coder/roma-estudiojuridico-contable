import { createFileRoute } from "@tanstack/react-router";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { getServiceBySlug } from "@/lib/services-data";

const service = getServiceBySlug("inversiones-inmobiliarias")!;

export const Route = createFileRoute("/inversiones-inmobiliarias")({
  component: () => <ServiceDetailPage service={service} />,
  head: () => ({
    meta: [
      { title: `${service.title} – ROMA Estudio Jurídico-Contable` },
      { name: "description", content: service.longSubtitle },
      { property: "og:title", content: `${service.title} – ROMA` },
      { property: "og:description", content: service.longSubtitle },
    ],
  }),
});
