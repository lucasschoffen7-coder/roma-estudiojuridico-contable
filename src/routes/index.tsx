import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/Hero";
import ServicesOverview from "@/components/ServicesOverview";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialsSection from "@/components/TestimonialsSection";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "ROMA – Estudio Jurídico-Contable en Paraguay" },
      { property: "og:description", content: "Asesoría jurídica, contable y notarial para personas y empresas en Paraguay." },
      { title: "ROMA – Estudio Jurídico-Contable en Paraguay" },
      {
        name: "description",
        content:
          "Asesoría integral jurídica y contable en Paraguay. Servicios contables, jurídicos, notariales, documentación e inversiones inmobiliarias.",
      },
    ],
  }),
});

function Index() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WhyChooseUs />
      <TestimonialsSection />
    </>
  );
}
