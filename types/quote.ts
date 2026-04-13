export type TierId = "tier-500" | "tier-2000" | "tier-5000" | "tier-unlimited";

export type ExtraId =
  | "multilang"
  | "crm"
  | "training"
  | "priority-support"
  | "analytics";

export type ExtraKind = "implementation" | "maintenance";

export interface Tier {
  id: TierId;
  label: string;
  rangeLabel: string;
  maxConversations: number | null;
  price: number;
}

export interface Extra {
  id: ExtraId;
  label: string;
  description: string;
  price: number;
  kind: ExtraKind;
  icon: string;
}

export interface QuoteTotals {
  basePrice: number;
  extrasSubtotal: number;
  extrasDiscount: number;
  implSubtotal: number;
  implIVA: number;
  implTotal: number;
  maintenanceBase: number;
  maintenancePriority: number;
  maintenanceSubtotal: number;
  maintenanceIVA: number;
  maintenanceTotal: number;
  deposit: number;
  finalPayment: number;
}

export interface Quote {
  id: string;
  createdAt: string;
  clientName: string;
  companyName: string;
  tierId: TierId;
  extraIds: ExtraId[];
  totals: QuoteTotals;
}
