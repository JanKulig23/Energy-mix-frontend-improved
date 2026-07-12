"use client";

// Custom hook for fetching the 3-day energy generation mix
// using TanStack Query.

import { useQuery } from "@tanstack/react-query";
import { fetchEnergyMix } from "@/services/api";
import type { DailyEnergyMix } from "@/types";

export const ENERGY_MIX_QUERY_KEY = ["energy-mix"] as const;

export function useEnergyMix() {
  return useQuery<DailyEnergyMix[], Error>({
    queryKey: ENERGY_MIX_QUERY_KEY,
    queryFn: async () => {
      const response = await fetchEnergyMix();
      return response.data;
    },
  });
}
