// Shared TypeScript types for the frontend.
// Mirror the backend's response contracts.

/** Fuel types in the UK energy generation mix. */
export type FuelType =
  | "biomass"
  | "coal"
  | "imports"
  | "gas"
  | "nuclear"
  | "other"
  | "hydro"
  | "solar"
  | "wind";

/** Daily energy mix with averaged percentages per fuel type. */
export interface DailyEnergyMix {
  date: string;
  generationMix: Record<FuelType, number>;
  cleanEnergyPercentage: number;
}

/** Response from GET /api/energy-mix */
export interface EnergyMixResponse {
  data: DailyEnergyMix[];
}

/** Optimal EV charging time window. */
export interface OptimalChargingWindow {
  startTime: string;
  endTime: string;
  cleanEnergyPercentage: number;
}

/** Response from GET /api/optimal-charging */
export interface OptimalChargingResponse {
  data: OptimalChargingWindow;
}

/** Structured error from the backend. */
export interface ApiError {
  error: {
    code: string;
    message: string;
    details?: unknown[];
  };
}

/** Available theme modes. */
export type ThemeMode = "light" | "dark" | "high-contrast";
