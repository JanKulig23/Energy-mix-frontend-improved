// Tests for the ChargingOptimizer component.

import { describe, it, expect, vi, afterEach } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/__tests__/utils/test-utils";
import { ChargingOptimizer } from "./ChargingOptimizer";
import * as api from "@/services/api";
import { mockOptimalChargingResult } from "@/__tests__/fixtures/mockData";

vi.mock("@/services/api");
const mockedFetchOptimalCharging = vi.mocked(api.fetchOptimalCharging);

describe("ChargingOptimizer", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it("renders the section title and description", () => {
    // Given / When
    renderWithProviders(<ChargingOptimizer />);

    // Then
    expect(screen.getByText("EV Charging Optimizer")).toBeInTheDocument();
    expect(screen.getByText(/Find the best time to charge/)).toBeInTheDocument();
  });

  it("renders a slider with initial value of 3", () => {
    // Given / When
    renderWithProviders(<ChargingOptimizer />);

    // Then
    const slider = screen.getByRole("slider");
    expect(slider).toHaveAttribute("aria-valuenow", "3");
  });

  it("renders the submit button", () => {
    // Given / When
    renderWithProviders(<ChargingOptimizer />);

    // Then
    expect(screen.getByText("Find Optimal Window")).toBeInTheDocument();
  });

  it("displays result after successful calculation", async () => {
    // Given
    const user = userEvent.setup();
    mockedFetchOptimalCharging.mockResolvedValue({
      data: mockOptimalChargingResult,
    });
    renderWithProviders(<ChargingOptimizer />);

    // When
    const button = screen.getByText("Find Optimal Window");
    await user.click(button);

    // Then
    await waitFor(() => {
      expect(screen.getByText("Optimal Charging Window Found")).toBeInTheDocument();
    });
    expect(screen.getByText("52.4%")).toBeInTheDocument();
    expect(mockedFetchOptimalCharging).toHaveBeenCalledWith(3);
  });

  it("displays error message on API failure", async () => {
    // Given
    const user = userEvent.setup();
    mockedFetchOptimalCharging.mockRejectedValue(new Error("Network error"));
    renderWithProviders(<ChargingOptimizer />);

    // When
    const button = screen.getByText("Find Optimal Window");
    await user.click(button);

    // Then
    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });
    expect(screen.getByText(/Network error/)).toBeInTheDocument();
  });
});
