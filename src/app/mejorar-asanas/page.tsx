import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AsanasSection from "@/components/AsanasSection";
import Footer from "@/components/Footer";
import Link from "next/link";

const SITE_URL = "https://salvadoraconesa.es";
const PAGE_URL = `${SITE_URL}/mejorar-asanas`;
const OG_IMAGE = `${SITE_URL}/imagenes/yoga/04_03_yoga_postura_triangular_1920x1080.jpg`;

export const metadata: Metadata = {
  title: "El Espacio para Mejorar las Asanas · Correcciones Técnicas | Salvadora Conesa",
  description:
    "Vídeos breves con correcciones básicas de postura, ajustes de apoyos y secuencia del Saludo al Sol paso a paso para mejorar tu práctica de asanas.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "El Espacio para Mejorar las Asanas · Correcciones Técnicas | Salvadora Conesa",
    description:
      "Correcciones breves y prácticas para ganar estabilidad, evitar compensaciones y alinear tu práctica de asanas y Saludo al Sol.",
    url: PAGE_URL,
    siteName: "Centro de Yoga Salvadora Conesa",
    locale: "es_ES",
    type: "article",
    images: [
      {
        url: OG_IMAGE,
        width: 1920,
        height: 1080,
        alt: "El Espacio para Mejorar las Asanas en el Centro de Yoga Salvadora Conesa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "El Espacio para Mejorar las Asanas | Salvadora Conesa",
    description:
      "Ajustes técnicos en vídeo para mejorar tus posturas de yoga y el Saludo al Sol.",
    images: [OG_IMAGE],
  },
};

const mejorarAsanasJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "El Espacio para Mejorar las Asanas",
  description:
    "Colección de vídeos breves con correcciones básicas y ajustes técnicos para mejorar la estabilidad y alineación en las asanas y el Saludo al Sol.",
  url: PAGE_URL,
  inLanguage: "es",
  author: {
    "@type": "Person",
    name: "Salvadora Conesa",
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "VideoObject",
          name: "I. Corrección básica",
          description:
            "Un ajuste sencillo que marca la diferencia en la base de la postura: cómo colocar bien los apoyos para sostener el resto del cuerpo con menos esfuerzo y más estabilidad.",
          contentUrl: `${SITE_URL}/videos/el_espacio_para_mejorar_las_asanas/correccion1.mp4`,
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "VideoObject",
          name: "II. Corrección básica",
          description:
            "Seguimos afinando el detalle: una segunda corrección muy sencilla para ganar estabilidad y evitar compensaciones innecesarias en la postura.",
          contentUrl: `${SITE_URL}/videos/el_espacio_para_mejorar_las_asanas/correccion2.mp4`,
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "VideoObject",
          name: "III. Saludo al sol",
          description:
            "La secuencia completa del saludo al sol, paso a paso, para integrar estas correcciones en una práctica fluida, consciente y bien alineada de principio a fin.",
          contentUrl: `${SITE_URL}/videos/el_espacio_para_mejorar_las_asanas/saludo_al_sol.mp4`,
        },
      },
    ],
  },
};

export default function MejorarAsanasPage() {
  return (
    <div className="bg-[#FAF9F6] text-[#1C1C1C] min-h-screen flex flex-col justify-between selection:bg-[#800020] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mejorarAsanasJsonLd) }}
      />
      <Navbar />

      <main className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="text-xs uppercase font-bold tracking-widest text-[#800020] hover:underline inline-flex items-center space-x-1"
          >
            <span>← Volver al Inicio</span>
          </Link>

          <Link
            href="/practica-yoga"
            className="text-xs uppercase font-bold tracking-wider text-[#96680E] hover:underline inline-flex items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200"
          >
            <span>✨ Ver Experiencia Completa: Practica Yoga</span>
            <span>→</span>
          </Link>
        </div>

        <AsanasSection />
      </main>

      <Footer />
    </div>
  );
}
