export default function Footer() {
  return (
    <footer className="bg-[#0D1B2A] border-t border-white/10 py-14 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        <div>
          <img
            src="/assets/roma-logo.png"
            alt="ROMA"
            className="h-14 w-auto brightness-0 invert mb-4"
          />
          <p className="font-serif text-white text-xl tracking-tight">
            ROMA – Estudio Jurídico-Contable
          </p>
        </div>

        <div className="md:col-span-2">
          <p className="text-white/70 text-[15px] leading-relaxed max-w-2xl">
            ROMA se ha consolidado como un referente en servicios jurídicos y
            contables.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/60">
            <a href="#inicio" className="hover:text-[#C9A646] transition-colors">
              Inicio
            </a>
            <a
              href="#servicios"
              className="hover:text-[#C9A646] transition-colors"
            >
              Servicios
            </a>
            <a href="#nosotros" className="hover:text-[#C9A646] transition-colors">
              Nosotros
            </a>
            <a href="#contacto" className="hover:text-[#C9A646] transition-colors">
              Contacto
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/40 tracking-wide">
        © {new Date().getFullYear()} ROMA – Estudio Jurídico-Contable. Todos los
        derechos reservados.
      </div>
    </footer>
  );
}
