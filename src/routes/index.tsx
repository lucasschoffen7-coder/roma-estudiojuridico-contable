import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/Hero";
import ServicesOverview from "@/components/ServicesOverview";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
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
      <ContactSection />
    </>
  );
}
