export interface ROIInput {
  ticketsPerMonth: number;
  costPerTicket: number;
  automationPct: number; // 0–100
  implTotal: number;
  monthlyMaintenance: number;
}

export interface ROIResult {
  grossMonthlySavings: number;
  netMonthlySavings: number;
  breakevenMonths: number | null; // null = never
  roi12m: number;        // %
  roi24m: number;        // %
  savedTickets: number;
  breakevenDate: Date | null;
  series: {
    month: number;
    cumulativeCost: number;
    cumulativeSavings: number;
    net: number;
  }[];
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export function computeROI({
  ticketsPerMonth,
  costPerTicket,
  automationPct,
  implTotal,
  monthlyMaintenance,
}: ROIInput): ROIResult {
  const automation = Math.max(0, Math.min(100, automationPct)) / 100;
  const savedTickets = ticketsPerMonth * automation;
  const grossMonthlySavings = savedTickets * costPerTicket;
  const netMonthlySavings = grossMonthlySavings - monthlyMaintenance;

  const breakevenMonths =
    netMonthlySavings > 0 ? implTotal / netMonthlySavings : null;

  const horizon = 24;
  const series = Array.from({ length: horizon + 1 }, (_, m) => {
    const cumulativeCost = implTotal + monthlyMaintenance * m;
    const cumulativeSavings = grossMonthlySavings * m;
    return {
      month: m,
      cumulativeCost: round2(cumulativeCost),
      cumulativeSavings: round2(cumulativeSavings),
      net: round2(cumulativeSavings - cumulativeCost),
    };
  });

  const calcROI = (months: number) => {
    const invested = implTotal + monthlyMaintenance * months;
    const earned = grossMonthlySavings * months;
    if (invested === 0) return 0;
    return ((earned - invested) / invested) * 100;
  };

  const breakevenDate =
    breakevenMonths != null && Number.isFinite(breakevenMonths)
      ? new Date(Date.now() + breakevenMonths * 30 * 24 * 60 * 60 * 1000)
      : null;

  return {
    grossMonthlySavings: round2(grossMonthlySavings),
    netMonthlySavings: round2(netMonthlySavings),
    breakevenMonths: breakevenMonths != null ? round2(breakevenMonths) : null,
    roi12m: round2(calcROI(12)),
    roi24m: round2(calcROI(24)),
    savedTickets: round2(savedTickets),
    breakevenDate,
    series,
  };
}
