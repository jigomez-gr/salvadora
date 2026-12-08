import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchCrmServices, CRM_API_BASE_URL } from "@/lib/crmServices";
import { findActivityBySlugOrId } from "@/lib/activitySlug";
import { FichaMultimediaClient } from "@/components/FichaMultimediaClient";
import BanosDeGongExperience from "@/components/BanosDeGongExperience";
import PracticaYogaExperience from "@/components/PracticaYogaExperience";
import MeditacionExperience from "@/components/MeditacionExperience";
import PujaDeGongExperience from "@/components/PujaDeGongExperience";
import GestaltExperience from "@/components/GestaltExperience";
import ConstelacionesExperience from "@/components/ConstelacionesExperience";
import EncuentrosExperience from "@/components/EncuentrosExperience";
import AyunoExperience from "@/components/AyunoExperience";
import BienestarExperience from "@/components/BienestarExperience";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SITE_URL = "https://salvadoraconesa.es";

function resolveCanonicalActivityUrl(slug: string, activity: { name: string }): string {
  if (/baño de gong/i.test(activity.name)) {
    return `${SITE_URL}/banos-de-gong`;
  }
  if (slug === "practica-yoga" || slug === "practica__yoga" || slug === "yoga") {
    return `${SITE_URL}/practica-yoga`;
  }
  if (
    slug === "meditacion" ||
    slug === "meditaciones" ||
    slug === "meditaciones-guiadas" ||
    slug === "kundalini-yoga" ||
    slug === "kundalini-yoga-meditacion"
  ) {
    return `${SITE_URL}/meditacion`;
  }
  if (
    slug === "puja" ||
    slug === "puja-de-gong" ||
    slug === "puja-de-gongs" ||
    slug === "puja__gong" ||
    slug === "la-puja-de-gong"
  ) {
    return `${SITE_URL}/puja-de-gong`;
  }
  if (
    slug === "gestalt" ||
    slug === "terapia-gestalt" ||
    slug === "terapia__gestalt" ||
    slug === "psicoterapia-gestalt" ||
    /gestalt/i.test(activity.name)
  ) {
    return `${SITE_URL}/gestalt`;
  }
  if (
    slug === "constelaciones" ||
    slug === "constelaciones-familiares" ||
    slug === "constelaciones__familiares" ||
    slug === "constelar" ||
    slug === "participante" ||
    /constelaci/i.test(activity.name)
  ) {
    return `${SITE_URL}/constelaciones`;
  }
  if (
    slug === "encuentros" ||
    slug === "encuentros-de-mujeres" ||
    slug === "encuentros__mujeres" ||
    slug === "mujeres" ||
    slug === "encuentro-mujeres" ||
    /mujeres|encuentro/i.test(activity.name)
  ) {
    return `${SITE_URL}/encuentros`;
  }
  if (
    slug === "ayuno" ||
    slug === "ayunos" ||
    slug === "ayuno-terapeutico" ||
    slug === "retiro-ayuno" ||
    slug === "retiro-de-ayuno" ||
    slug === "retiro-de-ayuno-terapeutico" ||
    /ayuno/i.test(activity.name)
  ) {
    return `${SITE_URL}/ayuno`;
  }
  if (
    slug === "bienestar" ||
    slug === "bienestar-experience" ||
    slug === "actividades-especiales" ||
    slug === "act-especiales" ||
    slug === "especiales" ||
    slug === "mas-alla-del-tumor" ||
    /bienestar|longevidad/i.test(activity.name)
  ) {
    return `${SITE_URL}/bienestar-experience`;
  }
  return `${SITE_URL}/actividad/${slug}`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { services, businessName } = await fetchCrmServices();
  const activity = findActivityBySlugOrId(slug, services);

  if (!activity) {
    return {
      title: "Ficha de Actividad | Escuela de Yoga Salvadora Conesa",
      description: "Consulta los detalles y contenido multimedia de nuestras actividades de Yoga y Bienestar.",
    };
  }

  const canonicalUrl = resolveCanonicalActivityUrl(slug, activity);

  const rawFlyer =
    activity.flyerParticularUrl ||
    activity.flyerParticularPath ||
    activity.flyerUrl ||
    activity.flyerPath;
  const flyerPreview = rawFlyer
    ? rawFlyer.startsWith("http")
      ? rawFlyer
      : `${SITE_URL}/${rawFlyer.replace(/^\/?(public\/)?/, "")}`
    : `${SITE_URL}/imagenes/01_05_yoga_sala_centro_1920x1080.jpg`;

  const datesText = activity.eventDatesText || activity.scheduleText || "Fechas disponibles";
  const desc = `${activity.name} en Escuela de Yoga Salvadora Conesa (Fuenlabrada). ${datesText}. Consulta el vídeo explicativo y flyer oficial.`;

  return {
    title: `🎬📄 ${activity.name} · Ficha Multimedia | ${businessName}`,
    description: desc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `🎬📄 ${activity.name} · Vídeo y Flyer Oficial`,
      description: desc,
      url: canonicalUrl,
      siteName: "Escuela de Yoga Salvadora Conesa",
      images: [
        {
          url: flyerPreview,
          width: 1200,
          height: 630,
          alt: `Cartel oficial de ${activity.name}`,
        },
      ],
      type: "video.other",
    },
    twitter: {
      card: "summary_large_image",
      title: `🎬📄 ${activity.name} · Vídeo y Flyer`,
      description: desc,
      images: [flyerPreview],
    },
  };
}

export default async function ActividadPage({ params }: PageProps) {
  const { slug } = await params;
  const { services } = await fetchCrmServices();
  const activity = findActivityBySlugOrId(slug, services);

  if (!activity) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 border border-stone-200 shadow-sm space-y-4">
          <span className="text-4xl block">🔍</span>
          <h1 className="font-serif text-2xl font-bold text-[#800020]">
            Actividad no encontrada
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            No hemos encontrado una actividad con el identificador &quot;{slug}&quot;.
            Puedes consultar todo nuestro catálogo de actividades actualizado.
          </p>
          <a
            href="/servicios"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#800020] hover:bg-[#660019] transition active:scale-95 shadow-xs"
          >
            Ver Catálogo de Actividades
          </a>
        </div>
      </div>
    );
  }

  // Si es Baño de Gong, renderizar la experiencia inmersiva completa
  if (/baño de gong/i.test(activity.name)) {
    return (
      <div className="bg-[#FAF9F6] text-[#1C1C1C] min-h-screen flex flex-col justify-between selection:bg-[#C5A059]/30 selection:text-[#12241D]">
        <Navbar />
        <main className="pt-24 sm:pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-500"
          >
            <Link
              href="/"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Inicio</span>
            </Link>
            <span>/</span>
            <Link
              href="/servicios"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Actividades</span>
            </Link>
            <span>/</span>
            <span className="text-[#800020] font-bold">Baños de Gong</span>
          </nav>
          <BanosDeGongExperience activity={activity} isEmbedded={false} />
        </main>
        <Footer />
      </div>
    );
  }

  // Si es Practica Yoga, renderizar la experiencia inmersiva completa
  if (slug === "practica-yoga" || slug === "practica__yoga" || slug === "yoga") {
    return (
      <div className="bg-[#FAF9F6] text-[#1C1C1C] min-h-screen flex flex-col justify-between selection:bg-[#C5A059]/30 selection:text-[#12241D]">
        <Navbar />
        <main className="pt-24 sm:pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-500"
          >
            <Link
              href="/"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Inicio</span>
            </Link>
            <span>/</span>
            <Link
              href="/servicios"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Actividades</span>
            </Link>
            <span>/</span>
            <span className="text-[#800020] font-bold">Practica Yoga</span>
          </nav>
          <PracticaYogaExperience activity={activity} />
        </main>
        <Footer />
      </div>
    );
  }

  // Si es Meditación / Kundalini Yoga, renderizar la experiencia inmersiva completa
  if (
    slug === "meditacion" ||
    slug === "meditaciones" ||
    slug === "meditaciones-guiadas" ||
    slug === "kundalini-yoga" ||
    slug === "kundalini-yoga-meditacion"
  ) {
    return (
      <div className="bg-[#FAF9F6] text-[#1C1C1C] min-h-screen flex flex-col justify-between selection:bg-[#C5A059]/30 selection:text-[#12241D]">
        <Navbar />
        <main className="pt-24 sm:pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-500"
          >
            <Link
              href="/"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Inicio</span>
            </Link>
            <span>/</span>
            <Link
              href="/servicios"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Actividades</span>
            </Link>
            <span>/</span>
            <span className="text-[#800020] font-bold">Meditaciones Guiadas</span>
          </nav>
          <MeditacionExperience activity={activity} />
        </main>
        <Footer />
      </div>
    );
  }

  // Si es Puja de Gong, renderizar la experiencia inmersiva completa
  if (
    slug === "puja" ||
    slug === "puja-de-gong" ||
    slug === "puja-de-gongs" ||
    slug === "puja__gong" ||
    slug === "la-puja-de-gong"
  ) {
    return (
      <div className="bg-[#FAF9F6] text-[#1C1C1C] min-h-screen flex flex-col justify-between selection:bg-[#C5A059]/30 selection:text-[#12241D]">
        <Navbar />
        <main className="pt-24 sm:pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-500"
          >
            <Link
              href="/"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Inicio</span>
            </Link>
            <span>/</span>
            <Link
              href="/servicios"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Actividades</span>
            </Link>
            <span>/</span>
            <span className="text-[#800020] font-bold">La Puja de Gong</span>
          </nav>
          <PujaDeGongExperience activity={activity} />
        </main>
        <Footer />
      </div>
    );
  }

  // Si es Terapia Gestalt, renderizar la experiencia inmersiva completa
  if (
    slug === "gestalt" ||
    slug === "terapia-gestalt" ||
    slug === "terapia__gestalt" ||
    slug === "psicoterapia-gestalt" ||
    /gestalt/i.test(activity.name)
  ) {
    return (
      <div className="bg-[#FAF9F6] text-[#1C1C1C] min-h-screen flex flex-col justify-between selection:bg-[#C5A059]/30 selection:text-[#12241D]">
        <Navbar />
        <main className="pt-24 sm:pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-500"
          >
            <Link
              href="/"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Inicio</span>
            </Link>
            <span>/</span>
            <Link
              href="/servicios"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Actividades</span>
            </Link>
            <span>/</span>
            <span className="text-[#800020] font-bold">Terapia Gestalt</span>
          </nav>
          <GestaltExperience activity={activity} isEmbedded={false} />
        </main>
        <Footer />
      </div>
    );
  }

  // Si es Constelaciones Familiares, renderizar la experiencia inmersiva completa
  if (
    slug === "constelaciones" ||
    slug === "constelaciones-familiares" ||
    slug === "constelaciones__familiares" ||
    slug === "constelar" ||
    slug === "participante" ||
    /constelaci/i.test(activity.name)
  ) {
    return (
      <div className="bg-[#FAF9F6] text-[#1C1C1C] min-h-screen flex flex-col justify-between selection:bg-[#C5A059]/30 selection:text-[#12241D]">
        <Navbar />
        <main className="pt-24 sm:pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-500"
          >
            <Link
              href="/"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Inicio</span>
            </Link>
            <span>/</span>
            <Link
              href="/servicios"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Actividades</span>
            </Link>
            <span>/</span>
            <span className="text-[#800020] font-bold">Constelaciones Familiares</span>
          </nav>
          <ConstelacionesExperience activity={activity} isEmbedded={false} />
        </main>
        <Footer />
      </div>
    );
  }

  // Si es Encuentros de Mujeres, renderizar la experiencia inmersiva completa
  if (
    slug === "encuentros" ||
    slug === "encuentros-de-mujeres" ||
    slug === "encuentros__mujeres" ||
    slug === "mujeres" ||
    slug === "encuentro-mujeres" ||
    /mujeres|encuentro/i.test(activity.name)
  ) {
    return (
      <div className="bg-[#FAF9F6] text-[#1C1C1C] min-h-screen flex flex-col justify-between selection:bg-[#C5A059]/30 selection:text-[#12241D]">
        <Navbar />
        <main className="pt-24 sm:pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-500"
          >
            <Link
              href="/"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Inicio</span>
            </Link>
            <span>/</span>
            <Link
              href="/servicios"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Actividades</span>
            </Link>
            <span>/</span>
            <span className="text-[#800020] font-bold">Encuentros de Mujeres</span>
          </nav>
          <EncuentrosExperience activity={activity} isEmbedded={false} />
        </main>
        <Footer />
      </div>
    );
  }

  // Si es Retiro de Ayuno Terapéutico, renderizar la experiencia inmersiva completa
  if (
    slug === "ayuno" ||
    slug === "ayunos" ||
    slug === "ayuno-terapeutico" ||
    slug === "retiro-ayuno" ||
    slug === "retiro-de-ayuno" ||
    slug === "retiro-de-ayuno-terapeutico" ||
    /ayuno/i.test(activity.name)
  ) {
    return (
      <div className="bg-[#FAF9F6] text-[#1C1C1C] min-h-screen flex flex-col justify-between selection:bg-[#C5A059]/30 selection:text-[#12241D]">
        <Navbar />
        <main className="pt-24 sm:pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-500"
          >
            <Link
              href="/"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Inicio</span>
            </Link>
            <span>/</span>
            <Link
              href="/servicios"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Actividades</span>
            </Link>
            <span>/</span>
            <span className="text-[#800020] font-bold">Retiro de Ayuno Terapéutico</span>
          </nav>
          <AyunoExperience activity={activity} isEmbedded={false} />
        </main>
        <Footer />
      </div>
    );
  }

  // Si es Bienestar Experience o Actividades Especiales, renderizar la experiencia inmersiva completa
  if (
    slug === "bienestar" ||
    slug === "bienestar-experience" ||
    slug === "actividades-especiales" ||
    slug === "act-especiales" ||
    slug === "especiales" ||
    slug === "mas-alla-del-tumor" ||
    /bienestar|longevidad/i.test(activity.name)
  ) {
    return (
      <div className="bg-[#FAF9F6] text-[#1C1C1C] min-h-screen flex flex-col justify-between selection:bg-[#C5A059]/30 selection:text-[#12241D]">
        <Navbar />
        <main className="pt-24 sm:pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-500"
          >
            <Link
              href="/"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Inicio</span>
            </Link>
            <span>/</span>
            <Link
              href="/servicios"
              className="hover:text-[#800020] transition inline-flex items-center gap-1"
            >
              <span>Actividades</span>
            </Link>
            <span>/</span>
            <span className="text-[#800020] font-bold">Bienestar Experience & Actividades Especiales</span>
          </nav>
          <BienestarExperience activity={activity} isEmbedded={false} />
        </main>
        <Footer />
      </div>
    );
  }

  // Resolver URL del vídeo
  const rawVideo =
    activity.videoParticularUrl ||
    activity.videoParticularPath ||
    activity.videoUrl ||
    activity.videoPath;
  const videoSrc = rawVideo
    ? rawVideo.startsWith("http")
      ? rawVideo
      : rawVideo.startsWith("/api/")
      ? `${CRM_API_BASE_URL}${rawVideo}`
      : rawVideo.startsWith("/")
      ? rawVideo
      : `/${rawVideo.replace(/\\/g, "/").replace(/^public\//, "").replace(/^media_base\//, "")}`
    : null;

  // Resolver URL del flyer
  const rawFlyer =
    activity.flyerParticularUrl ||
    activity.flyerParticularPath ||
    activity.flyerUrl ||
    activity.flyerPath;
  const flyerSrc = rawFlyer
    ? rawFlyer.startsWith("http")
      ? rawFlyer
      : rawFlyer.startsWith("/api/")
      ? `${CRM_API_BASE_URL}${rawFlyer}`
      : rawFlyer.startsWith("/")
      ? rawFlyer
      : `/${rawFlyer.replace(/\\/g, "/").replace(/^public\//, "").replace(/^media_base\//, "")}`
    : null;

  return (
    <FichaMultimediaClient
      activity={activity}
      videoSrc={videoSrc}
      flyerSrc={flyerSrc}
    />
  );
}
