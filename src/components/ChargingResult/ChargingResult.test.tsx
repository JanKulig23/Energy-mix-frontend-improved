// Tests for the ChargingResult component.

import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "@/__tests__/utils/test-utils";
import { ChargingResult } from "./ChargingResult";
import { mockOptimalChargingResult } from "@/__tests__/fixtures/mockData";

describe("ChargingResult", () => {
  it("renders the result card with start time, end time, and percentage", () => {
    // Given / When
    renderWithProviders(<ChargingResult result={mockOptimalChargingResult} />);

    // Then
    expect(screen.getByText("Optimal Charging Window Found")).toBeInTheDocument();
    expect(screen.getByText("Start")).toBeInTheDocument();
    expect(screen.getByText("End")).toBeInTheDocument();
    expect(screen.getByText("Clean Energy")).toBeInTheDocument();
    expect(screen.getByText("52.4%")).toBeInTheDocument();
  });

  it("has an accessible region label", () => {
    // Given / When
    renderWithProviders(<ChargingResult result={mockOptimalChargingResult} />);

    // Then
    const region = screen.getByRole("region", {
      name: "Optimal charging window result",
    });
    expect(region).toBeInTheDocument();
  });

  it("formats start and end datetimes correctly", () => {
    // Given / When
    renderWithProviders(<ChargingResult result={mockOptimalChargingResult} />);

    // Then
    const resultElement = screen.getByRole("region");
    expect(resultElement.textContent).toContain("12:00");
    expect(resultElement.textContent).toContain("15:00");
  });
});
