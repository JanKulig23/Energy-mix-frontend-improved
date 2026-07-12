// Zod validation schemas for frontend form inputs.

import { z } from "zod";

/**
 * Schema for validating the charging duration input.
 * Mirrors backend validation to catch errors client-side.
 */
export const chargingHoursSchema = z
  .number({
    message: "Charging duration must be a number",
  })
  .int("Charging duration must be a whole number")
  .min(1, "Minimum charging duration is 1 hour")
  .max(6, "Maximum charging duration is 6 hours");

export type ChargingHours = z.infer<typeof chargingHoursSchema>;
