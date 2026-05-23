import { createFileRoute } from "@tanstack/react-router";
import TeamSection from "@/components/TeamSection";

export const Route = createFileRoute("/equipo")({
  component: EquipoPage,
  head: () => ({
    meta: [
      { title: "Nuestro Equipo – ROMA Estudio Jurídico-Contable" },
      {
        name: "description",
        content:
          "Conocé al equipo de profesionales de ROMA: abogados, contadores y escribanos al servicio de personas y empresas en Paraguay.",
      },
    ],
  }),
});

function EquipoPage() {
  return (
    <div className="pt-24 bg-[#0A0A0B]">
      <TeamSection />
    </div>
  );
}
