import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services-data";
import { Button } from "@/components/ui/button";

export default function ServicesOverview() {
  return <section id="servicios" className="bg-background px-5 py-20 sm:px-8 md:py-24">
    <div className="mx-auto max-w-7xl">
      <header className="mb-12 grid gap-5 md:grid-cols-2 md:items-end">
        <div><p className="mb-4 text-xs font-semibold uppercase text-primary">Áreas de práctica</p><h2 className="font-serif text-4xl leading-tight md:text-5xl">Una mirada integral.<br /><span className="italic text-primary">Soluciones a tu medida.</span></h2></div>
        <p className="max-w-lg text-sm leading-7 text-muted-foreground md:ml-auto">Soluciones integrales jurídicas, contables y notariales para personas, empresas, trámites e inversiones en Paraguay.</p>
      </header>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map((s, i) => <article key={s.slug} className="service-card flex min-h-72 flex-col rounded-lg border border-border bg-card p-7">
        <div className="mb-7 flex items-center justify-between"><s.icon className="h-8 w-8 text-primary" strokeWidth={1.4} /><span className="text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span></div>
        <h3 className="mb-3 font-serif text-2xl font-semibold">{s.title}</h3><p className="mb-7 flex-1 text-sm leading-6 text-muted-foreground">{s.shortDescription}</p>
        <Button asChild variant="link" className="h-auto justify-between border-t border-border px-0 pt-5 text-xs"><Link to={s.path}>Ver más <ArrowUpRight /></Link></Button>
      </article>)}</div>
    </div>
  </section>;
}
