import {
  EXTRAS_DISCOUNT_RATE,
  EXTRAS_DISCOUNT_THRESHOLD,
  EXTRA_BY_ID,
  IVA_RATE,
  MAINTENANCE_RATE,
  TIER_BY_ID,
} from "@/lib/constants";
import type { ExtraId, QuoteTotals, TierId } from "@/types/quote";

export interface PricingInput {
  tierId: TierId;
  extraIds: ExtraId[];
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export function computeQuote({ tierId, extraIds }: PricingInput): QuoteTotals {
  const tier = TIER_BY_ID[tierId];
  const basePrice = tier.price;

  const selected = extraIds.map((id) => EXTRA_BY_ID[id]).filter(Boolean);
  const implExtras = selected.filter((e) => e.kind === "implementation");
  const priority = selected.find((e) => e.id === "priority-support");

  const extrasSubtotal = implExtras.reduce((sum, e) => sum + e.price, 0);

  const qualifiesForDiscount = selected.length >= EXTRAS_DISCOUNT_THRESHOLD;
  const extrasDiscount = qualifiesForDiscount
    ? extrasSubtotal * EXTRAS_DISCOUNT_RATE
    : 0;

  const implSubtotal = basePrice + extrasSubtotal - extrasDiscount;
  const implIVA = implSubtotal * IVA_RATE;
  const implTotal = implSubtotal + implIVA;

  const maintenanceBase = basePrice * MAINTENANCE_RATE;
  const maintenancePriority = priority ? priority.price : 0;
  const maintenanceSubtotal = maintenanceBase + maintenancePriority;
  const maintenanceIVA = maintenanceSubtotal * IVA_RATE;
  const maintenanceTotal = maintenanceSubtotal + maintenanceIVA;

  const deposit = implTotal / 2;
  const finalPayment = implTotal - deposit;

  return {
    basePrice: round2(basePrice),
    extrasSubtotal: round2(extrasSubtotal),
    extrasDiscount: round2(extrasDiscount),
    implSubtotal: round2(implSubtotal),
    implIVA: round2(implIVA),
    implTotal: round2(implTotal),
    maintenanceBase: round2(maintenanceBase),
    maintenancePriority: round2(maintenancePriority),
    maintenanceSubtotal: round2(maintenanceSubtotal),
    maintenanceIVA: round2(maintenanceIVA),
    maintenanceTotal: round2(maintenanceTotal),
    deposit: round2(deposit),
    finalPayment: round2(finalPayment),
  };
}

export function formatUSD(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(n);
}
