// Formatting utilities for dates, numbers, and percentages.

/**
 * Formats an ISO date string to a human-readable date.
 * Example: "2026-07-11" → "Friday, 11 July 2026"
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString + "T00:00:00Z");
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Formats an ISO date string to a short date.
 * Example: "2026-07-11" → "11 Jul"
 */
export function formatShortDate(dateString: string): string {
  const date = new Date(dateString + "T00:00:00Z");
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

/**
 * Returns a relative day label (Today, Tomorrow, Day After Tomorrow)
 * or falls back to the formatted date.
 */
export function getDayLabel(dateString: string): string {
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];

  const tomorrow = new Date(today);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split("T")[0];

  const dayAfter = new Date(today);
  dayAfter.setUTCDate(dayAfter.getUTCDate() + 2);
  const dayAfterStr = dayAfter.toISOString().split("T")[0];

  if (dateString === todayStr) return "Today";
  if (dateString === tomorrowStr) return "Tomorrow";
  if (dateString === dayAfterStr) return "Day After Tomorrow";

  return formatDate(dateString);
}

/**
 * Formats an ISO datetime string to a readable time.
 * Example: "2026-07-11T14:00:00Z" → "14:00"
 */
export function formatTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

/**
 * Formats an ISO datetime string to a short date and time.
 * Example: "2026-07-11T14:00:00Z" → "11 Jul, 14:00"
 */
export function formatShortDateTime(isoString: string): string {
  const date = new Date(isoString);
  const datePart = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
  const timePart = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
  return `${datePart}, ${timePart}`;
}

/**
 * Formats an ISO datetime string to a full readable datetime.
 * Example: "2026-07-11T14:00:00Z" → "Friday, 11 July 2026 at 14:00 UTC"
 */
export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);
  const datePart = date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const timePart = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
  return `${datePart} at ${timePart} UTC`;
}

/**
 * Formats a number as a percentage string.
 * Example: 35.8 → "35.8%"
 */
export function formatPercentage(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}
