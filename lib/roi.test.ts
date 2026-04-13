import { describe, expect, it } from "vitest";
import { computeROI } from "./roi";

describe("computeROI", () => {
  it("basic scenario: 1000 tickets, $3/ticket, 70% automation", () => {
    const r = computeROI({
      ticketsPerMonth: 1000,
      costPerTicket: 3,
      automationPct: 70,
      implTotal: 5626,
      monthlyMaintenance: 406,
    });
    // saved tickets = 700, gross savings = 2100/mes
    expect(r.savedTickets).toBe(700);
    expect(r.grossMonthlySavings).toBe(2100);
    // net = 2100 - 406 = 1694
    expect(r.netMonthlySavings).toBe(1694);
    // breakeven = 5626 / 1694 ≈ 3.32 meses
    expect(r.breakevenMonths).toBeCloseTo(3.32, 1);
  });

  it("returns null breakeven when savings <= maintenance", () => {
    const r = computeROI({
      ticketsPerMonth: 100,
      costPerTicket: 1,
      automationPct: 50,
      implTotal: 5000,
      monthlyMaintenance: 200,
    });
    // gross 50, net = -150
    expect(r.netMonthlySavings).toBe(-150);
    expect(r.breakevenMonths).toBeNull();
  });

  it("series has 25 entries (months 0..24)", () => {
    const r = computeROI({
      ticketsPerMonth: 500,
      costPerTicket: 2,
      automationPct: 60,
      implTotal: 3000,
      monthlyMaintenance: 300,
    });
    expect(r.series.length).toBe(25);
    expect(r.series[0].cumulativeCost).toBe(3000);
    expect(r.series[0].cumulativeSavings).toBe(0);
  });

  it("clamps automation pct to [0, 100]", () => {
    const over = computeROI({
      ticketsPerMonth: 100,
      costPerTicket: 1,
      automationPct: 150,
      implTotal: 1000,
      monthlyMaintenance: 100,
    });
    expect(over.savedTickets).toBe(100); // clamped to 100%
  });
});
