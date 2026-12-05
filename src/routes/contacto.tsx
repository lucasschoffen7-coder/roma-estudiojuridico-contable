import { createFileRoute } from "@tanstack/react-router";
import ContactSection from "@/components/ContactSection";

export const Route = createFileRoute("/contacto")({
  component: ContactoPage,
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Contacto — ROMA Estudio Jurídico-Contable" },
      {
        name: "description",
        content:
          "Contactá a ROMA Estudio Jurídico-Contable. Asesoramiento jurídico, contable, notarial, documental e inmobiliario en Paraguay.",
      },
      {
        property: "og:title",
        content: "Contacto — ROMA Estudio Jurídico-Contable",
      },
      {
        property: "og:description",
        content:
          "Contactanos por WhatsApp, teléfono o email para recibir atención profesional y personalizada.",
      },
    ],
  }),
});

function ContactoPage() {
  return (
    <div className="pt-24">
      <ContactSection />
    </div>
  );
}
