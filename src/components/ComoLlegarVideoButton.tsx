"use client";

import { useState } from "react";
import { MapPin, Play, Download, X } from "lucide-react";

const WEB_VIDEO_URL = "/videos/como-llegar-escuela.mp4";
const WHATSAPP_VIDEO_URL = "/videos/como-llegar-escuela-whatsapp.mp4";
const POSTER_URL = "/videos/como-llegar-escuela-poster.jpg";

interface ComoLlegarVideoButtonProps {
  variant?: "pill" | "banner";
}

export function ComoLlegarVideoButton({ variant = "pill" }: ComoLlegarVideoButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {variant === "banner" ? (
        <div className="pt-2 border-t border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="text-xs text-amber-950 font-medium flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#800020] shrink-0" />
            <span>¿Es tu primera clase? Te mostramos cómo llegar paso a paso.</span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#800020] hover:bg-[#660019] text-white font-bold text-xs shadow-sm transition cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 text-[#E5C378] fill-current shrink-0" />
            <span>Ver vídeo: cómo llegar el primer día de clase</span>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          title="Vídeo explicativo: cómo llegar el primer día de clase a la Escuela de Yoga Salvadora Conesa"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-bold text-[#800020] bg-amber-50 hover:bg-amber-100 border border-[#C5A059]/60 shadow-2xs transition active:scale-95 cursor-pointer whitespace-nowrap"
        >
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span>¿Primera clase? Cómo llegar</span>
        </button>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Vídeo explicativo cómo llegar el primer día de clase a la Escuela de Yoga Salvadora Conesa"
        >
          <div
            className="relative w-full max-w-4xl bg-stone-950 rounded-2xl overflow-hidden shadow-2xl border border-[#C5A059]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#800020] text-white">
              <div className="min-w-0">
                <h3 className="font-serif text-sm sm:text-base font-bold leading-snug truncate">
                  Vídeo explicativo: cómo llegar el primer día de clase a la Escuela de Yoga Salvadora Conesa
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg bg-black/20 hover:bg-black/40 text-white transition cursor-pointer shrink-0"
                aria-label="Cerrar vídeo"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="w-full bg-black aspect-video">
              <video
                src={WEB_VIDEO_URL}
                poster={POSTER_URL}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-black"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 bg-stone-900 border-t border-white/10 text-xs text-stone-300">
              <span>Club Social Parque Granada · Calle Holanda 1, Fuenlabrada (Metro Parque Europa)</span>
              <a
                href={WHATSAPP_VIDEO_URL}
                download="Como_llegar_clase_yoga_whatsapp.mp4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-semibold transition whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Descargar versión móvil / WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
