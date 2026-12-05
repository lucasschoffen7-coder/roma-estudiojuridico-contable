import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services-data";
import { Button } from "@/components/ui/button";

export default function ServicesOverview() {
  return (
    <section id="servicios" className="bg-secondary border-t border-border px-6 py-20 md:py-24 scroll-mt-20">
      <header className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-primary text-xs font-semibold uppercase mb-4">Áreas de práctica</p>
        <h2 className="text-foreground font-serif text-4xl md:text-6xl mb-5">Servicios <span className="italic text-roma-bronze">profesionales</span></h2>
        <p className="text-muted-foreground leading-relaxed">Soluciones integrales jurídicas, contables y notariales para personas, empresas, trámites e inversiones en Paraguay.</p>
      </header>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <motion.article key={service.slug} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="service-card group rounded-lg bg-card border border-border p-7 flex flex-col min-h-80 transition-all duration-300 hover:border-primary active:border-primary focus-within:border-primary">
            <div className="flex justify-between items-center mb-7">
              <service.icon className="text-roma-bronze group-hover:text-primary group-active:text-primary" size={28} strokeWidth={1.6} />
              <span className="text-muted-foreground text-xs">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="font-serif text-2xl text-foreground mb-3">{service.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-7">{service.shortDescription}</p>
            <Button asChild variant="ghost" className="border-t border-border rounded-none justify-between px-0 hover:bg-transparent hover:text-primary">
              <Link to={service.path}>Ver más <ArrowUpRight size={18} /></Link>
            </Button>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
