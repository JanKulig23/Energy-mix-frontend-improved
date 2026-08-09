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
export interface DailyEnergyMix {
  date: string;
  generationMix: Record<FuelType, number>;
  cleanEnergyPercentage: number;
}
export interface EnergyMixResponse {
  data: DailyEnergyMix[];
}

export interface OptimalChargingWindow {
  startTime: string;
  endTime: string;
  cleanEnergyPercentage: number;
}
export interface OptimalChargingResponse {
  data: OptimalChargingWindow;
}
export interface ApiError {
  error: {
    code: string;
    message: string;
    details?: unknown[];
  };
}

export type ThemeMode = "light" | "dark" | "system";
