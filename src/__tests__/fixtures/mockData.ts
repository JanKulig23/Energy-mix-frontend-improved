import type { DailyEnergyMix, OptimalChargingWindow } from "@/types";

export const mockEnergyMixData: DailyEnergyMix[] = [
  {
    date: new Date().toISOString().split("T")[0],
    generationMix: {
      biomass: 5,
      coal: 0,
      imports: 18,
      gas: 45,
      nuclear: 15,
      other: 1,
      hydro: 2,
      solar: 7,
      wind: 7,
    },
    cleanEnergyPercentage: 36,
  },
  {
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    generationMix: {
      biomass: 6,
      coal: 0,
      imports: 17,
      gas: 40,
      nuclear: 14,
      other: 1,
      hydro: 3,
      solar: 10,
      wind: 9,
    },
    cleanEnergyPercentage: 42,
  },
  {
    date: new Date(Date.now() + 172800000).toISOString().split("T")[0],
    generationMix: {
      biomass: 4,
      coal: 0,
      imports: 19,
      gas: 48,
      nuclear: 16,
      other: 1,
      hydro: 1,
      solar: 5,
      wind: 6,
    },
    cleanEnergyPercentage: 32,
  },
];

export const mockOptimalChargingResult: OptimalChargingWindow = {
  startTime: "2026-07-11T12:00:00Z",
  endTime: "2026-07-11T15:00:00Z",
  cleanEnergyPercentage: 52.4,
};
