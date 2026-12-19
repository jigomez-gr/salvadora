"use client";

import { useState, useEffect } from "react";
import { Sparkles, Calendar, X, ChevronLeft, ChevronRight, Play } from "lucide-react";

const sesionFotos = [
  {
    src: "/imagenes/gong/sesion_2026_12_12/01_gong_en_sesion.jpg",
    alt: "El sonido del Gong durante la sesión dedicada al Sistema Inmunológico",
    caption: "La vibración del Gong en plena sesión",
  },
  {
    src: "/imagenes/gong/sesion_2026_12_12/02_vibracion_gong.jpg",
    alt: "Momento de toque del Gong bajo la cálida luz roja de la sala",
    caption: "Frecuencias armónicas y luz cálida",
  },
  {
    src: "/imagenes/gong/sesion_2026_12_12/03_ambiente_luz_roja.jpg",
    alt: "Ambiente íntimo en la sala del Centro de Yoga Salvadora Conesa",
    caption: "Atmósfera recogida y envolvente",
  },
  {
    src: "/imagenes/gong/sesion_2026_12_12/04_sala_relajacion_grupo.jpg",
    alt: "Participantes en relajación profunda durante el baño de Gong del 12 de diciembre de 2026",
    caption: "El grupo en relajación profunda",
  },
];

const sesionVideos = [
  {
    id: "resumen",
    label: "Vídeo resumen",
    title: "Momentos de la sesión del 12 de diciembre",
    src: "/videos/gong/sesion_gong_inmunologico_2026_12_12_resumen.mp4",
    poster: "/imagenes/gong/sesion_2026_12_12/04_sala_relajacion_grupo.jpg",
  },
  {
    id: "sala",
    label: "En directo en la sala",
    title: "La energía vivida durante el Baño de Gong",
    src: "/videos/gong/sesion_gong_inmunologico_2026_12_12_sala.mp4",
    poster: "/imagenes/gong/sesion_2026_12_12/01_gong_en_sesion.jpg",
  },
];

export default function GongSection() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePhotoIndex(null);
      if (e.key === "ArrowRight") {
        setActivePhotoIndex((prev) =>
          prev === null ? null : (prev + 1) % sesionFotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + sesionFotos.length) % sesionFotos.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activePhotoIndex]);

  const videos = [
    {
      id: "1",
      num: "I.",
      title: "El olfato que volvió",
      description:
        "Un testimonio conmovedor sobre el impacto profundo de la terapia de sonido: cómo la vibración pura del Gong desbloquea canales sutiles en el organismo, reactiva terminaciones nerviosas y puede devolver facultades que creíamos perdidas, como el sentido del olfato.",
      src: "/videos/gong/Serie_1_el_olfato_que_volvio.mp4",
      poster: "/videos/gong/Serie_1_el_olfato_que_volvio-poster.jpg",
    },
    {
      id: "2",
      num: "II.",
      title: "El Gong es un maestro",
      description:
        "El Gong nunca suena igual: vibra y responde a la atmósfera, la temperatura y la energía de las personas en la sala. Entrar en meditación con el Gong permite una armonización profunda sin esfuerzo, donde el sonido guía la relajación de todo el grupo.",
      src: "/videos/gong/Serie_3_el_gong_es_un_maestro.mp4",
      poster: "/videos/gong/Serie_3_el_gong_es_un_maestro-poster.jpg",
    },
    {
      id: "3",
      num: "III.",
      title: "Once minutos y la vibración del sonido",
      description:
        "Bastan once minutos continuados de práctica para que la mente comience a reorganizarse en calma. El Gong es un maestro vivo: su sonido muta según la energía de la sala, guiándonos hacia un estado meditativo instantáneo donde el esfuerzo desaparece.",
      src: "/videos/gong/Serie_5_once_minutos_y_gong.mp4",
      poster: "/videos/gong/Serie_5_once_minutos_y_gong-poster.jpg",
    },
  ];

  return (
    <section id="gong" className="scroll-mt-24 pt-8 border-t border-[#C5A059]/20">
      <div className="max-w-5xl mx-auto space-y-10">

        {/* Section Header */}
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#C5A059] font-bold block">
            Vibración, Sonido y Armonización
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#800020]">
            SOBRE EL GONG
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#1C1C1C]/80 leading-relaxed font-sans bg-white p-6 sm:p-8 rounded-xl border border-[#C5A059]/20 shadow-sm">
            <p>
              El Gong no es un instrumento musical al uso, sino una herramienta terapéutica ancestral que trabaja a través de la vibración del sonido. Cada vez que lo toco, el Gong suena y vibra de forma única: responde a la temperatura, a la atmósfera y, sobre todo, a la energía y relajación de las personas presentes en la sala. Por eso decimos que el Gong es, ante todo, un maestro.
            </p>
            <p>
              A través de sus frecuencias armónicas, el sonido penetra en cada célula, aflojando tensiones físicas arraigadas y silenciando el diálogo mental sin necesidad de forzar la concentración. En estos dos vídeos reflexiono sobre su capacidad sanadora y cómo nos ayuda a profundizar en la práctica interior.
            </p>
          </div>
        </div>

        {/* Reseña destacada — Sesión del 12 de diciembre de 2026 */}
        <article className="relative overflow-hidden rounded-2xl border border-[#C5A059]/40 bg-gradient-to-br from-[#3D000F] via-[#5C0017] to-[#800020] text-[#FAF9F6] shadow-xl">
          {/* Halo decorativo suave */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#C5A059]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-red-500/15 blur-3xl"
          />

          <div className="relative z-10 p-6 sm:p-8 lg:p-10 space-y-8">
            {/* Cabecera y texto de la reseña */}
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#F0D79A]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Reseña especial
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#FAF9F6]/85">
                  <Calendar className="w-4 h-4 text-[#C5A059]" />
                  12 de diciembre de 2026
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-4xl font-bold leading-tight text-white">
                Sesión dedicada al Sistema Inmunológico
              </h3>

              <p className="text-sm sm:text-base text-[#FAF9F6]/90 leading-relaxed font-sans">
                Fue muy emocionante la última sesión del día{" "}
                <strong className="font-semibold text-[#F0D79A]">
                  12 de diciembre de 2026
                </strong>
                , dedicada al{" "}
                <strong className="font-semibold text-white">
                  Sistema Inmunológico
                </strong>
                . Os compartimos unos vídeos e imágenes de lo vivido esa noche en
                la sala; estaremos encantados de que acudáis a la próxima.
              </p>
            </div>

            {/* Vídeos de la sesión */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sesionVideos.map((vid) => (
                <div
                  key={vid.id}
                  className="rounded-xl overflow-hidden bg-black/50 border border-[#C5A059]/30 shadow-lg flex flex-col"
                >
                  <div className="relative aspect-video bg-black">
                    <video
                      src={vid.src}
                      poster={vid.poster}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                    />
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between gap-2 bg-[#2B000B]/90 border-t border-[#C5A059]/20">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#F0D79A] font-bold block">
                        {vid.label}
                      </span>
                      <p className="text-xs sm:text-sm text-[#FAF9F6] font-medium">
                        {vid.title}
                      </p>
                    </div>
                    <Play className="w-4 h-4 text-[#C5A059] shrink-0" />
                  </div>
                </div>
              ))}
            </div>

            {/* Galería de fotos */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-widest text-[#F0D79A] font-bold">
                  Imágenes de la sesión
                </span>
                <span className="text-[11px] text-[#FAF9F6]/65">
                  Pulsa en cualquier foto para ampliarla
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {sesionFotos.map((foto, idx) => (
                  <button
                    key={foto.src}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#C5A059]/30 bg-black/40 text-left shadow-md focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                  >
                    <img
                      src={foto.src}
                      alt={foto.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-2.5 pt-6 opacity-90 group-hover:opacity-100 transition">
                      <p className="text-[11px] leading-snug text-white font-medium">
                        {foto.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Invitación a la próxima sesión */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-[#C5A059]/25">
              <p className="text-xs sm:text-sm text-[#FAF9F6]/90">
                ¿Te gustaría vivir el próximo Baño de Gong en el Centro?
              </p>
              <a
                href="/banos-de-gong"
                className="inline-flex items-center justify-center rounded-full bg-[#C5A059] px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#2B000B] shadow-md transition hover:bg-[#D4B36E]"
              >
                Ver próximas sesiones
              </a>
            </div>
          </div>
        </article>

        {/* Videos Subsection */}
        <div className="space-y-8 pt-4">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#800020]">
            Vídeos
          </h3>

          {/* Video Grid (3 items balanced layout matching Meditacion) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((vid) => (
              <div
                key={vid.id}
                className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-md hover:shadow-xl transition duration-300 flex flex-col"
              >
                <div className="relative aspect-video bg-stone-900 border-b border-stone-100">
                  <video
                    src={vid.src}
                    poster={vid.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain bg-black"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#800020] mb-2">
                      {vid.num} {vid.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#1C1C1C]/75 leading-relaxed">
                      {vid.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Concluding Note */}
          <div className="bg-[#FAF9F6] p-6 rounded-xl border border-[#C5A059]/30 text-center space-y-2 mt-8">
            <p className="text-xs sm:text-sm text-[#1C1C1C]/85 font-medium leading-relaxed max-w-3xl mx-auto">
              El Gong se experimenta con todo el cuerpo. Si sientes la llamada de sumergirte en sus baños de sonido o en las Pujas de Gong nocturnas, te esperamos en nuestras sesiones especiales en el Centro.
            </p>
          </div>
        </div>

      </div>

      {/* Visor ampliado de fotografías */}
      {activePhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galería de la sesión del 12 de diciembre de 2026"
          onClick={() => setActivePhotoIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            aria-label="Cerrar imagen"
            onClick={() => setActivePhotoIndex(null)}
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            aria-label="Imagen anterior"
            onClick={(e) => {
              e.stopPropagation();
              setActivePhotoIndex(
                (activePhotoIndex - 1 + sesionFotos.length) % sesionFotos.length
              );
            }}
            className="absolute left-3 sm:left-6 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/25"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full space-y-3 text-center"
          >
            <img
              src={sesionFotos[activePhotoIndex].src}
              alt={sesionFotos[activePhotoIndex].alt}
              className="mx-auto max-h-[78vh] w-auto rounded-xl border border-[#C5A059]/40 object-contain shadow-2xl"
            />
            <p className="text-sm text-[#FAF9F6]/90 font-medium">
              {sesionFotos[activePhotoIndex].caption}{" "}
              <span className="text-[#C5A059]">
                ({activePhotoIndex + 1} / {sesionFotos.length})
              </span>
            </p>
          </div>

          <button
            type="button"
            aria-label="Siguiente imagen"
            onClick={(e) => {
              e.stopPropagation();
              setActivePhotoIndex((activePhotoIndex + 1) % sesionFotos.length);
            }}
            className="absolute right-3 sm:right-6 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/25"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
