import type { CrmService } from "./crmServices";
import { buildEventJsonLd, formatMadridIso8601 } from "./eventJsonLd";

export { formatMadridIso8601 };

export function buildEncuentrosEventJsonLd(activity?: CrmService | null) {
  return buildEventJsonLd(activity, {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Encuentro de Mujeres - Círculo de Sororidad y Naturaleza",
    description:
      "Jornada y retiro vivencial de reconexión femenina, movimiento en naturaleza, dinámicas al fuego y meditación guiado por Salvadora Conesa.",
    image:
      "https://salvadoraconesa.es/imagenes/encuentro_mujeres/06_encuentro_mujeres_circulo_bosque.jpeg",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Centro de Yoga Salvadora Conesa y Entorno Natural",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Calle de las Navas, 17",
        addressLocality: "Fuenlabrada",
        postalCode: "28944",
        addressRegion: "Madrid",
        addressCountry: "ES",
      },
    },
    offers: {
      "@type": "Offer",
      name: "Reserva de Plaza Encuentro de Mujeres",
      price: activity?.price || "0.00",
      priceCurrency: "EUR",
      availability: "https://schema.org/LimitedAvailability",
      url: "https://salvadoraconesa.es/encuentros",
    },
    performer: {
      "@type": "Person",
      name: "Salvadora Conesa",
      jobTitle: "Terapeuta Gestalt y Facilitadora de Círculos Femeninos",
    },
  });
}
