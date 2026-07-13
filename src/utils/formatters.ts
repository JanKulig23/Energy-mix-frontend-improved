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
 * Formats a number as a percentage string.
 * Example: 35.8 → "35.8%"
 */
export function formatPercentage(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}
