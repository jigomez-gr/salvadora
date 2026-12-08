import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import NagnaYogaSection from "@/components/NagnaYogaSection";
import Footer from "@/components/Footer";
import Link from "next/link";

const SITE_URL = "https://salvadoraconesa.es";
const PAGE_URL = `${SITE_URL}/nagna-yoga`;
const OG_IMAGE = `${SITE_URL}/imagenes/yoga/07_04_yoga_respiracion_1920x1080.jpg`;

export const metadata: Metadata = {
  title: "Nagna Yoga · El Yoga del Conocimiento en Vídeo | Salvadora Conesa",
  description:
    "Nagna Yoga es el espacio de vídeos breves de Salvadora Conesa sobre anatomía aplicada a la práctica, respiración consciente, filosofía yóguica y silencio interior.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Nagna Yoga · El Yoga del Conocimiento en Vídeo | Salvadora Conesa",
    description:
      "Vídeos breves sobre el origen del conocimiento, respiración consciente, anatomía del cuerpo en movimiento y el silencio como maestro.",
    url: PAGE_URL,
    siteName: "Centro de Yoga Salvadora Conesa",
    locale: "es_ES",
    type: "article",
    images: [
      {
        url: OG_IMAGE,
        width: 1920,
        height: 1080,
        alt: "Nagna Yoga y respiración consciente en el Centro de Yoga Salvadora Conesa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nagna Yoga · El Yoga del Conocimiento | Salvadora Conesa",
    description:
      "Vídeos breves de anatomía aplicada, respiración consciente y fundamentos de la filosofía yóguica.",
    images: [OG_IMAGE],
  },
};

const nagnaYogaJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Nagna Yoga · El Yoga del Conocimiento",
  description:
    "Colección de vídeos breves de yoga sobre anatomía aplicada a la práctica, respiración consciente, filosofía yóguica y quietud interior.",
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
          name: "I. El origen del conocimiento",
          description:
            "Una primera toma de contacto con el espíritu del Nagna Yoga: de dónde viene, y qué sentido tiene detenerse a comprender antes de practicar.",
          contentUrl: `${SITE_URL}/videos/nagna_yoga/nagnayoga1.mp4`,
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "VideoObject",
          name: "II. La respiración consciente",
          description:
            "Claves sencillas sobre el papel de la respiración en la práctica, y cómo convertirla en la guía silenciosa de cada movimiento.",
          contentUrl: `${SITE_URL}/videos/nagna_yoga/nagnayoga2.mp4`,
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "VideoObject",
          name: "III. Anatomía del cuerpo en movimiento",
          description:
            "Nociones de anatomía aplicadas a la práctica, para entender qué le estamos pidiendo al cuerpo en cada postura.",
          contentUrl: `${SITE_URL}/videos/nagna_yoga/nagnayoga3.mp4`,
        },
      },
      {
        "@type": "ListItem",
        position: 4,
        item: {
          "@type": "VideoObject",
          name: "IV. El silencio como maestro",
          description:
            "Un acercamiento a la quietud y a la escucha interior como parte esencial del aprendizaje del yoga.",
          contentUrl: `${SITE_URL}/videos/nagna_yoga/nagnayoga4.mp4`,
        },
      },
    ],
  },
};

export default function NagnaYogaPage() {
  return (
    <div className="bg-[#FAF9F6] text-[#1C1C1C] min-h-screen flex flex-col justify-between selection:bg-[#800020] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(nagnaYogaJsonLd) }}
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

        <NagnaYogaSection />
      </main>

      <Footer />
    </div>
  );
}
