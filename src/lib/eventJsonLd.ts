import type { CrmService } from "./crmServices";

const PENDING_RE = /por\s*confirmar|pr[oó]ximamente|sin\s*fecha/i;

const SPANISH_MONTHS: Record<string, string> = {
  enero: "01",
  febrero: "02",
  marzo: "03",
  abril: "04",
  mayo: "05",
  junio: "06",
  julio: "07",
  agosto: "08",
  septiembre: "09",
  setiembre: "09",
  octubre: "10",
  noviembre: "11",
  diciembre: "12",
};

function getMadridOffsetForUtcGuess(utcGuess: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    timeZoneName: "longOffset",
  }).formatToParts(utcGuess);
  const offsetRaw = parts.find((p) => p.type === "timeZoneName")?.value ?? "";
  const offsetMatch = offsetRaw.match(/([+-]\d{2}:\d{2})/);
  return offsetMatch ? offsetMatch[1] : "+01:00";
}

function parseSpanishEventDatesText(
  text?: string | null,
): { startDate: string; endDate?: string } | null {
  if (!text || PENDING_RE.test(text)) return null;

  const dateMatch = text.match(
    /(\d{1,2})\s+de\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\s+(?:de\s+)?(\d{4})/i,
  );
  if (!dateMatch) return null;

  const day = dateMatch[1].padStart(2, "0");
  const month = SPANISH_MONTHS[dateMatch[2].toLowerCase()];
  const year = dateMatch[3];
  if (!month) return null;

  const ymd = `${year}-${month}-${day}`;
  const check = new Date(`${ymd}T12:00:00Z`);
  if (Number.isNaN(check.getTime())) return null;

  const timeMatch = text.match(
    /(\d{1,2}):(\d{2})(?:\s*(?:a|-|–)\s*(\d{1,2}):(\d{2}))?/,
  );
  if (!timeMatch) {
    return { startDate: ymd };
  }

  const startHour = timeMatch[1].padStart(2, "0");
  const startMin = timeMatch[2];
  const offset = getMadridOffsetForUtcGuess(new Date(`${ymd}T${startHour}:${startMin}:00Z`));
  const startDate = `${ymd}T${startHour}:${startMin}:00${offset}`;

  let endDate: string | undefined;
  if (timeMatch[3] && timeMatch[4]) {
    const endHour = timeMatch[3].padStart(2, "0");
    const endMin = timeMatch[4];
    const endOffset = getMadridOffsetForUtcGuess(new Date(`${ymd}T${endHour}:${endMin}:00Z`));
    endDate = `${ymd}T${endHour}:${endMin}:00${endOffset}`;
  }

  return { startDate, ...(endDate ? { endDate } : {}) };
}

/**
 * Formats an ISO/date string to ISO 8601 in Europe/Madrid with its exact UTC offset (+01:00 or +02:00)
 * when a time is present, or YYYY-MM-DD if only a calendar date was provided.
 */
export function formatMadridIso8601(rawDate: string): string | null {
  const trimmed = rawDate.trim();
  if (!trimmed) return null;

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
  const offsetRaw = get("timeZoneName");
  const offsetMatch = offsetRaw.match(/([+-]\d{2}:\d{2})/);
  const offset = offsetMatch ? offsetMatch[1] : "+01:00";

  return `${year}-${month}-${day}T${hour}:${minute}:${second}${offset}`;
}

export function resolveConfirmedEventDates(
  activity?: CrmService | null,
): { startDate: string; endDate?: string } | null {
  if (!activity) return null;

  const definiteEdition = activity.editions?.find(
    (ed) =>
      ed.isDateDefinite &&
      ed.status !== "cancelled" &&
      Boolean(ed.scheduledAt || ed.startsAt),
  );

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

  if (!rawStart) {
    return parseSpanishEventDatesText(activity.eventDatesText);
  }

  const startDate = formatMadridIso8601(rawStart);
  if (!startDate) return null;

  const rawEnd = definiteEdition?.endsAt || activity.eventEndDate || null;
  const endDate = rawEnd ? formatMadridIso8601(rawEnd) : null;

  return {
    startDate,
    ...(endDate ? { endDate } : {}),
  };
}

export function buildEventJsonLd<T extends Record<string, unknown>>(
  activity: CrmService | null | undefined,
  schemaBase: T,
): (T & { startDate: string; endDate?: string }) | null {
  const dates = resolveConfirmedEventDates(activity);
  if (!dates) return null;

  const location = schemaBase.location as
    | { name?: string; address?: { addressLocality?: string } }
    | undefined;
  const locationName = location?.name || "";
  const locality = location?.address?.addressLocality || "";
  if (
    !locationName ||
    PENDING_RE.test(locationName) ||
    (locality && PENDING_RE.test(locality))
  ) {
    return null;
  }

  return {
    ...schemaBase,
    startDate: dates.startDate,
    ...(dates.endDate ? { endDate: dates.endDate } : {}),
  };
}
