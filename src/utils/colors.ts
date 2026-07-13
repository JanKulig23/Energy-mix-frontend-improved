import type { FuelType } from "@/types";

/**
 * Maps each fuel type to its corresponding CSS variable for styling.
 */
export const FUEL_COLORS: Record<FuelType, string> = {
  biomass: "var(--color-biomass)",
  coal: "var(--color-coal)",
  imports: "var(--color-imports)",
  gas: "var(--color-gas)",
  nuclear: "var(--color-nuclear)",
  other: "var(--color-other)",
  hydro: "var(--color-hydro)",
  solar: "var(--color-solar)",
  wind: "var(--color-wind)",
};
