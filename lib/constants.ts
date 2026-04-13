import type { Extra, Tier } from "@/types/quote";

export const IVA_RATE = 0.16;
export const EXTRAS_DISCOUNT_THRESHOLD = 3;
export const EXTRAS_DISCOUNT_RATE = 0.10;
export const MAINTENANCE_RATE = 0.10;

export const TIERS: Tier[] = [
  {
    id: "tier-500",
    label: "Starter",
    rangeLabel: "Hasta 500 conv/mes",
    maxConversations: 500,
    price: 2000,
  },
  {
    id: "tier-2000",
    label: "Growth",
    rangeLabel: "501 — 2,000 conv/mes",
    maxConversations: 2000,
    price: 3500,
  },
  {
    id: "tier-5000",
    label: "Scale",
    rangeLabel: "2,001 — 5,000 conv/mes",
    maxConversations: 5000,
    price: 5500,
  },
  {
    id: "tier-unlimited",
    label: "Enterprise",
    rangeLabel: "Más de 5,000 conv/mes",
    maxConversations: null,
    price: 8000,
  },
];

export const EXTRAS: Extra[] = [
  {
    id: "multilang",
    label: "Multiidioma",
    description: "Español + Inglés + Portugués",
    price: 800,
    kind: "implementation",
    icon: "Languages",
  },
  {
    id: "crm",
    label: "Integración CRM",
    description: "HubSpot, Salesforce, Pipedrive, etc.",
    price: 600,
    kind: "implementation",
    icon: "Plug",
  },
  {
    id: "training",
    label: "Entrenamiento con datos",
    description: "Documentos, FAQs, historial del cliente",
    price: 500,
    kind: "implementation",
    icon: "Brain",
  },
  {
    id: "priority-support",
    label: "Soporte prioritario 24/7",
    description: "+$300/mes · se suma al mantenimiento",
    price: 300,
    kind: "maintenance",
    icon: "ShieldCheck",
  },
  {
    id: "analytics",
    label: "Panel de analytics",
    description: "Reportes y métricas de conversaciones",
    price: 400,
    kind: "implementation",
    icon: "BarChart3",
  },
];

export const TIER_BY_ID = Object.fromEntries(TIERS.map((t) => [t.id, t])) as Record<
  Tier["id"],
  Tier
>;

export const EXTRA_BY_ID = Object.fromEntries(EXTRAS.map((e) => [e.id, e])) as Record<
  Extra["id"],
  Extra
>;
