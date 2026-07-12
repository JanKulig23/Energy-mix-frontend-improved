// Energy source color mapping for Recharts pie chart cells.
// Uses CSS custom properties with fallback hex values.

import type { FuelType } from "@/types";

/**
 * Maps each fuel type to a CSS custom property reference
 * and a static fallback value for use in Recharts.
 *
 * Since Recharts requires inline hex/rgb values rather than
 * CSS variables, we provide static defaults here that match
 * the light theme. The actual theming is handled via the
 * CSS custom properties in globals.css.
 */
export const FUEL_COLORS: Record<FuelType, string> = {
  biomass: "#6b8e5e",
  coal: "#4a4a4a",
  imports: "#8b7cb6",
  gas: "#c4793b",
  nuclear: "#4a90c4",
  other: "#9ca3af",
  hydro: "#3a8fb7",
  solar: "#d4a843",
  wind: "#5b9a6e",
};

/**
 * Human-readable labels for each fuel type.
 */
export const FUEL_LABELS: Record<FuelType, string> = {
  biomass: "Biomass",
  coal: "Coal",
  imports: "Imports",
  gas: "Gas",
  nuclear: "Nuclear",
  other: "Other",
  hydro: "Hydro",
  solar: "Solar",
  wind: "Wind",
};

/**
 * Fuel types classified as clean energy.
 */
export const CLEAN_ENERGY_TYPES: FuelType[] = [
  "biomass",
  "nuclear",
  "hydro",
  "wind",
  "solar",
];

/**
 * Resolves the runtime color for a fuel type by reading the
 * CSS custom property from the document root. Falls back to
 * the static FUEL_COLORS mapping.
 */
export function getFuelColor(fuel: FuelType): string {
  if (typeof window === "undefined") return FUEL_COLORS[fuel];

  const cssVar = `--color-${fuel}`;
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(cssVar)
    .trim();

  return value || FUEL_COLORS[fuel];
}
