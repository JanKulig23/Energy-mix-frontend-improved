"use client";

// Custom hook for the optimal charging window calculation
// using TanStack Query with on-demand fetching.

import { useQuery } from "@tanstack/react-query";
import { fetchOptimalCharging } from "@/services/api";
import type { OptimalChargingWindow } from "@/types";
import { useState } from "react";

export const CHARGING_QUERY_KEY = ["optimal-charging"] as const;

export function useChargingOptimizer() {
  const [hours, setHours] = useState<number | null>(null);

  const query = useQuery<OptimalChargingWindow, Error>({
    queryKey: [...CHARGING_QUERY_KEY, hours],
    queryFn: async () => {
      const response = await fetchOptimalCharging(hours!);
      return response.data;
    },
    enabled: hours !== null, // Only fetch when hours is set
  });

  const calculate = (newHours: number) => {
    setHours(newHours);
  };

  const reset = () => {
    setHours(null);
  };

  return {
    data: query.data ?? null,
    isLoading: query.isLoading && hours !== null,
    isFetching: query.isFetching,
    error: query.error?.message ?? null,
    calculate,
    reset,
  };
}
