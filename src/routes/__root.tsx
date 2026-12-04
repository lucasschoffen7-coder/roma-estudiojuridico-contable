import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-7xl text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Página no encontrada
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La página que buscas no existe o fue movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-2xl text-foreground">
          No pudimos cargar esta página
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ocurrió un error inesperado. Podés reintentar o volver al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Reintentar
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:border-primary hover:text-primary"
          >
            Inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ROMA – Estudio Jurídico-Contable en Paraguay" },
      {
        name: "description",
        content:
          "Asesoría integral jurídica y contable en Paraguay. Servicios contables, jurídicos, notariales, documentación e inversiones inmobiliarias.",
      },
      { name: "author", content: "ROMA" },
      { property: "og:title", content: "ROMA – Estudio Jurídico-Contable en Paraguay" },
      {
        property: "og:description",
        content: "Asesoría integral jurídica y contable en Paraguay. Servicios contables, jurídicos, notariales, documentación e inversiones inmobiliarias.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "ROMA – Estudio Jurídico-Contable en Paraguay" },
      { name: "twitter:description", content: "Asesoría integral jurídica y contable en Paraguay. Servicios contables, jurídicos, notariales, documentación e inversiones inmobiliarias." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/LQwcgWWNdiQgHr3tpVIe3qo4LNA3/social-images/social-1784225273032-LOGO_PROPAGANDA__(1).webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/LQwcgWWNdiQgHr3tpVIe3qo4LNA3/social-images/social-1784225273032-LOGO_PROPAGANDA__(1).webp" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LegalService",
          name: "ROMA Estudio Jurídico-Contable",
          description:
            "Asesoría integral jurídica, contable, notarial, documental e inmobiliaria en Paraguay.",
          url: "/",
          logo: "/assets/roma-logo.png",
          telephone: ["+595983826773", "+595983226146", "+595983640031"],
          email: "roma_estudiojuridico@hotmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Av. Santa Rosa de Lima",
            addressLocality: "Santa Rosa del Monday",
            addressRegion: "Alto Paraná",
            addressCountry: "PY",
          },
          areaServed: { "@type": "Country", name: "Paraguay" },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "07:00",
              closes: "17:30",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Saturday",
              opens: "07:00",
              closes: "11:00",
            },
          ],
          sameAs: ["https://wa.me/595983826773"],
        }),
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="font-sans bg-background text-foreground min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </QueryClientProvider>
  );
}
