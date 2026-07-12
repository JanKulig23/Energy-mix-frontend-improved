// Tests for the EnergyMixDashboard component.

import { describe, it, expect, vi, afterEach } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import { renderWithProviders } from "@/__tests__/utils/test-utils";
import { EnergyMixDashboard } from "./EnergyMixDashboard";
import * as api from "@/services/api";
import { mockEnergyMixData } from "@/__tests__/fixtures/mockData";

vi.mock("@/services/api");
const mockedFetchEnergyMix = vi.mocked(api.fetchEnergyMix);

describe("EnergyMixDashboard", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it("renders the section title", async () => {
    // Given
    mockedFetchEnergyMix.mockResolvedValue({ data: mockEnergyMixData });

    // When
    renderWithProviders(<EnergyMixDashboard />);

    // Then
    expect(screen.getByText("Energy Generation Mix")).toBeInTheDocument();
  });

  it("shows loading state initially", () => {
    // Given — API promise that never resolves
    mockedFetchEnergyMix.mockReturnValue(new Promise(() => {}));

    // When
    renderWithProviders(<EnergyMixDashboard />);

    // Then
    expect(screen.getByText("Fetching energy mix data...")).toBeInTheDocument();
  });

  it("renders three pie chart cards after data loads", async () => {
    // Given
    mockedFetchEnergyMix.mockResolvedValue({ data: mockEnergyMixData });

    // When
    renderWithProviders(<EnergyMixDashboard />);

    // Then
    await waitFor(() => {
      expect(screen.getByText("Today")).toBeInTheDocument();
    });

    expect(screen.getByText("Tomorrow")).toBeInTheDocument();
    expect(screen.getByText("Day After Tomorrow")).toBeInTheDocument();
  });

  it("displays clean energy percentages", async () => {
    // Given
    mockedFetchEnergyMix.mockResolvedValue({ data: mockEnergyMixData });

    // When
    renderWithProviders(<EnergyMixDashboard />);

    // Then
    await waitFor(() => {
      expect(screen.getByText(/36\.0% clean/)).toBeInTheDocument();
    });
    expect(screen.getByText(/42\.0% clean/)).toBeInTheDocument();
    expect(screen.getByText(/32\.0% clean/)).toBeInTheDocument();
  });

  it("shows error state with retry button", async () => {
    // Given
    mockedFetchEnergyMix.mockRejectedValue(new Error("API unavailable"));

    // When
    renderWithProviders(<EnergyMixDashboard />);

    // Then
    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    expect(screen.getByText(/API unavailable/)).toBeInTheDocument();
    expect(screen.getByText("Retry")).toBeInTheDocument();
  });
});
