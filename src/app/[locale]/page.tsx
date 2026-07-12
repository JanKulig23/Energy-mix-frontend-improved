"use client";

// Main page — assembles the energy mix dashboard and charging
// optimizer into a single, responsive page layout.

import { EnergyMixDashboard } from "@/components/EnergyMixDashboard/EnergyMixDashboard";
import { ChargingOptimizer } from "@/components/ChargingOptimizer/ChargingOptimizer";

export default function Home() {
  return (
    <main id="main-content" style={{ 
      maxWidth: "var(--max-width)", 
      margin: "0 auto", 
      padding: "var(--space-2xl) var(--space-lg)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3xl)",
    }}>
      <EnergyMixDashboard />
      <ChargingOptimizer />
    </main>
  );
}
