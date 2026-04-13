import { describe, expect, it } from "vitest";
import { computeQuote } from "./pricing";

describe("computeQuote", () => {
  it("matches the CLAUDE.md example: tier-2000 + CRM + training + analytics", () => {
    const t = computeQuote({
      tierId: "tier-2000",
      extraIds: ["crm", "training", "analytics"],
    });
    expect(t.basePrice).toBe(3500);
    expect(t.extrasSubtotal).toBe(1500);
    expect(t.extrasDiscount).toBe(150);
    expect(t.implSubtotal).toBe(4850);
    expect(t.implIVA).toBe(776);
    expect(t.implTotal).toBe(5626);
    expect(t.maintenanceBase).toBe(350);
    expect(t.maintenancePriority).toBe(0);
    expect(t.maintenanceTotal).toBe(406);
  });

  it("no extras: base price only", () => {
    const t = computeQuote({ tierId: "tier-500", extraIds: [] });
    expect(t.basePrice).toBe(2000);
    expect(t.extrasSubtotal).toBe(0);
    expect(t.extrasDiscount).toBe(0);
    expect(t.implTotal).toBe(2320);
    expect(t.maintenanceTotal).toBe(232);
  });

  it("2 extras: no discount applies", () => {
    const t = computeQuote({
      tierId: "tier-500",
      extraIds: ["crm", "analytics"],
    });
    expect(t.extrasSubtotal).toBe(1000);
    expect(t.extrasDiscount).toBe(0);
  });

  it("priority-support counts toward the 3-extra threshold and goes to maintenance", () => {
    const t = computeQuote({
      tierId: "tier-500",
      extraIds: ["crm", "analytics", "priority-support"],
    });
    // 3 selected extras → discount triggers, but discount only on impl extras
    expect(t.extrasSubtotal).toBe(1000); // crm + analytics
    expect(t.extrasDiscount).toBe(100);
    expect(t.maintenancePriority).toBe(300);
    // maintenance: 2000*0.10 + 300 = 500 + IVA = 580
    expect(t.maintenanceTotal).toBe(580);
  });

  it("only priority-support: no impl extras, maintenance includes priority", () => {
    const t = computeQuote({
      tierId: "tier-5000",
      extraIds: ["priority-support"],
    });
    expect(t.extrasSubtotal).toBe(0);
    expect(t.extrasDiscount).toBe(0);
    // maintenance: 5500*0.10 + 300 = 850 + IVA(136) = 986
    expect(t.maintenanceBase).toBe(550);
    expect(t.maintenancePriority).toBe(300);
    expect(t.maintenanceTotal).toBe(986);
  });

  it("all extras selected on tier-unlimited", () => {
    const t = computeQuote({
      tierId: "tier-unlimited",
      extraIds: ["multilang", "crm", "training", "priority-support", "analytics"],
    });
    // impl extras: 800+600+500+400 = 2300, discount 10% = 230
    expect(t.extrasSubtotal).toBe(2300);
    expect(t.extrasDiscount).toBe(230);
    // impl subtotal: 8000 + 2300 - 230 = 10070, IVA = 1611.2, total 11681.2
    expect(t.implSubtotal).toBe(10070);
    expect(t.implTotal).toBeCloseTo(11681.2, 2);
    // maintenance: 800 + 300 = 1100, IVA 176, total 1276
    expect(t.maintenanceTotal).toBe(1276);
  });

  it("deposit is 50% of implementation total", () => {
    const t = computeQuote({ tierId: "tier-2000", extraIds: [] });
    expect(t.deposit + t.finalPayment).toBeCloseTo(t.implTotal, 2);
    expect(t.deposit).toBeCloseTo(t.implTotal / 2, 2);
  });
});
