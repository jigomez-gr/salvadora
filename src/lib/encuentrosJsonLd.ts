import type { CrmService } from "./crmServices";

const PENDING_RE = /por\s*confirmar|pr[oó]ximamente|sin\s*fecha/i;

/**
 * Formats an ISO/date string to ISO 8601 in Europe/Madrid with its exact UTC offset (+01:00 or +02:00)
 * when a time is present, or YYYY-MM-DD if only a calendar date was provided.
 */
export function formatMadridIso8601(rawDate: string): string | null {
  const trimmed = rawDate.trim();
  if (!trimmed) return null;

  // Date-only (no time part)
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const check = new Date(`${trimmed}T12:00:00Z`);
    return Number.isNaN(check.getTime()) ? null : trimmed;
  }

  const date = new Date(trimmed);
  if (Number.isNaN(date.getTime())) return null;

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZoneName: "longOffset",
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  const year = get("year");
  const month = get("month");
  const day = get("day");
  const hour = get("hour") === "24" ? "00" : get("hour");
  const minute = get("minute");
  const second = get("second");
  const offsetRaw = get("timeZoneName"); // e.g. "GMT+01:00" or "GMT+02:00"
  const offsetMatch = offsetRaw.match(/([+-]\d{2}:\d{2})/);
  const offset = offsetMatch ? offsetMatch[1] : "+01:00";

  return `${year}-${month}-${day}T${hour}:${minute}:${second}${offset}`;
}

export function buildEncuentrosEventJsonLd(activity?: CrmService | null) {
  if (!activity) return null;

  const definiteEdition = activity.editions?.find(
    (ed) =>
      ed.isDateDefinite &&
      ed.status !== "cancelled" &&
      Boolean(ed.scheduledAt || ed.startsAt),
  );

  // If the activity is explicitly marked without a definite date and has no definite edition, omit Event
  if (activity.sinfechadefinitiva === "S" && !definiteEdition) {
    return null;
  }

  if (
    !definiteEdition &&
    activity.eventDatesText &&
    PENDING_RE.test(activity.eventDatesText) &&
    !activity.eventStartDate
  ) {
    return null;
  }

  const rawStart =
    definiteEdition?.scheduledAt ||
    definiteEdition?.startsAt ||
    activity.eventStartDate ||
    null;

  if (!rawStart) return null;

  const startDate = formatMadridIso8601(rawStart);
  if (!startDate) return null;

  const rawEnd = definiteEdition?.endsAt || activity.eventEndDate || null;
  const endDate = rawEnd ? formatMadridIso8601(rawEnd) : null;

  // Location must also be confirmed (not pending)
  const locationName = "Centro de Yoga Salvadora Conesa y Entorno Natural";
  const locality = "Fuenlabrada";
  if (PENDING_RE.test(locationName) || PENDING_RE.test(locality)) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Encuentro de Mujeres - Círculo de Sororidad y Naturaleza",
    description:
      "Jornada y retiro vivencial de reconexión femenina, movimiento en naturaleza, dinámicas al fuego y meditación guiado por Salvadora Conesa.",
    image:
      "https://salvadoraconesa.es/imagenes/encuentro_mujeres/06_encuentro_mujeres_circulo_bosque.jpeg",
    startDate,
    ...(endDate ? { endDate } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: locationName,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Calle de las Navas, 17",
        addressLocality: locality,
        postalCode: "28944",
        addressRegion: "Madrid",
        addressCountry: "ES",
      },
    },
    offers: {
      "@type": "Offer",
      name: "Reserva de Plaza Encuentro de Mujeres",
      price: activity.price || "0.00",
      priceCurrency: "EUR",
      availability: "https://schema.org/LimitedAvailability",
      url: "https://salvadoraconesa.es/encuentros",
    },
    performer: {
      "@type": "Person",
      name: "Salvadora Conesa",
      jobTitle: "Terapeuta Gestalt y Facilitadora de Círculos Femeninos",
    },
  };
}
