// API service — centralised backend communication.

import type {
  EnergyMixResponse,
  OptimalChargingResponse,
} from "@/types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

/**
 * Generic fetch wrapper with error handling.
 */
async function apiFetch<T>(endpoint: string): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const message =
      errorBody?.error?.message ||
      `Request failed with status ${response.status}`;
    throw new ApiRequestError(message, response.status);
  }

  return response.json();
}

/**
 * Fetches the 3-day energy generation mix from the backend.
 */
export async function fetchEnergyMix(): Promise<EnergyMixResponse> {
  return apiFetch<EnergyMixResponse>("/api/energy-mix");
}

/**
 * Fetches the optimal EV charging window for the given duration.
 *
 * @param hours - Charging duration in full hours (1–6)
 */
export async function fetchOptimalCharging(
  hours: number,
): Promise<OptimalChargingResponse> {
  return apiFetch<OptimalChargingResponse>(
    `/api/optimal-charging?hours=${hours}`,
  );
}

/**
 * Custom error class for API request failures.
 */
export class ApiRequestError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = "ApiRequestError";
    this.statusCode = statusCode;
  }
}
