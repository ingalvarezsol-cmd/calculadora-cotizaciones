"use client";

import { EXTRA_BY_ID, TIER_BY_ID } from "@/lib/constants";
import {
  AGENCY_CONTACT,
  AGENCY_NAME,
  AGENCY_TAGLINE,
  LOGO_DATA_URL,
  quoteTemplate,
} from "@/lib/pdf-template";
import { formatUSD } from "@/lib/pricing";
import type { ExtraId, QuoteTotals, TierId } from "@/types/quote";

export interface GeneratePdfInput {
  quoteId: string;
  clientName: string;
  companyName: string;
  date: string; // ISO date (YYYY-MM-DD)
  tierId: TierId;
  extraIds: ExtraId[];
  totals: QuoteTotals;
}

/* -------------------------------------------------------------------------- */
/*  Google Noto Serif fonts — embedded in the PDF so it renders identically   */
/*  on every OS. Fetched once, lazily, and cached.                            */
/* -------------------------------------------------------------------------- */
const NOTO_SERIF_REGULAR_URL =
  "https://fonts.gstatic.com/s/notoserif/v23/ga6iaw1J5X9T9RW6j9bNVls-hfgvz8JcMofYTa32J4wsL2JAlAhZqFGjPh3tAg.ttf";
const NOTO_SERIF_BOLD_URL =
  "https://fonts.gstatic.com/s/notoserif/v23/ga6Law1J5X9T9RW6j9bNfFIMZhhWnFTyNZIQD1-_AbuQPVvVgg.ttf";

let fontCache: {
  NotoSerifRegular: { data: ArrayBuffer; fallback: true };
  NotoSerifBold: { data: ArrayBuffer; fallback: false };
} | null = null;

async function loadFonts() {
  if (fontCache) return fontCache;
  const [reg, bold] = await Promise.all([
    fetch(NOTO_SERIF_REGULAR_URL).then((r) => r.arrayBuffer()),
    fetch(NOTO_SERIF_BOLD_URL).then((r) => r.arrayBuffer()),
  ]);
  fontCache = {
    NotoSerifRegular: { data: reg, fallback: true },
    NotoSerifBold: { data: bold, fallback: false },
  };
  return fontCache;
}

/* -------------------------------------------------------------------------- */

function formatDateEs(iso: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function buildLineItems(input: GeneratePdfInput): string[][] {
  const tier = TIER_BY_ID[input.tierId];
  const rows: string[][] = [];

  rows.push([
    `Chatbot con IA · ${tier.label}`,
    `${tier.rangeLabel}. Implementación base del chatbot, configuración y puesta en producción.`,
    formatUSD(tier.price),
  ]);

  for (const id of input.extraIds) {
    const extra = EXTRA_BY_ID[id];
    if (!extra) continue;
    const suffix = extra.kind === "maintenance" ? " · mensual" : " · único";
    rows.push([
      `${extra.label}${suffix}`,
      extra.description,
      `+${formatUSD(extra.price)}${extra.kind === "maintenance" ? "/mes" : ""}`,
    ]);
  }

  return rows;
}

export async function generateQuotePdf(
  input: GeneratePdfInput,
): Promise<Blob> {
  const [{ generate }, { text, line, rectangle, image }, { table }] =
    await Promise.all([
      import("@pdfme/generator"),
      import("@pdfme/schemas"),
      import("@pdfme/schemas"),
    ]);

  const fonts = await loadFonts();
  const { totals } = input;
  const hasDiscount = totals.extrasDiscount > 0;

  const items = buildLineItems(input);

  const inputs = [
    {
      /* agency */
      agencyLogo: LOGO_DATA_URL ?? "",
      agencyName: AGENCY_NAME,
      agencyTagline: AGENCY_TAGLINE,

      /* quote meta */
      quoteLabel: "COTIZACIÓN",
      quoteId: `#${input.quoteId.slice(0, 8).toUpperCase()}`,
      quoteDate: formatDateEs(input.date),

      /* client block */
      clientTitle: "PREPARADA PARA",
      companyName: input.companyName || "—",
      clientName: input.clientName ? `Atención: ${input.clientName}` : "",

      /* service block */
      serviceTitle: "SERVICIO",
      serviceName: "Implementación de Chatbot con IA",
      serviceTier: TIER_BY_ID[input.tierId].rangeLabel,

      /* table */
      itemsTable: JSON.stringify(items),

      /* totals */
      subtotalLabel: "Subtotal implementación",
      subtotalValue: formatUSD(totals.basePrice + totals.extrasSubtotal),
      discountLabel: hasDiscount ? "Descuento extras (10%)" : "",
      discountValue: hasDiscount ? `−${formatUSD(totals.extrasDiscount)}` : "",
      ivaLabel: "IVA (16%)",
      ivaValue: formatUSD(totals.implIVA),

      /* total */
      totalLabel: "TOTAL IMPLEMENTACIÓN",
      totalValue: `${formatUSD(totals.implTotal)} USD`,

      /* maintenance */
      maintLabel: "MANTENIMIENTO MENSUAL",
      maintValue: `${formatUSD(totals.maintenanceTotal)} / mes`,

      /* payment terms */
      termsTitle: "CONDICIONES DE PAGO",
      termsBody:
        `• 50% de anticipo (${formatUSD(totals.deposit)} USD) para iniciar el proyecto.\n` +
        `• 50% restante (${formatUSD(totals.finalPayment)} USD) al entregar la implementación.\n` +
        `• Mantenimiento mensual se factura a partir del mes siguiente al go-live.\n` +
        `• Precios en USD · IVA mexicano del 16% incluido · Cotización válida por 30 días.`,

      /* footer */
      footerLeft: AGENCY_CONTACT,
      footerRight: `${AGENCY_NAME} · ${formatDateEs(input.date)}`,
    },
  ];

  const pdf = await generate({
    template: quoteTemplate,
    inputs,
    plugins: { text, line, rectangle, image, table },
    options: {
      font: fonts,
      title: `Cotización ${input.companyName || ""}`.trim(),
    },
  });

  return new Blob([pdf.buffer as ArrayBuffer], { type: "application/pdf" });
}

export async function downloadQuotePdf(input: GeneratePdfInput) {
  const blob = await generateQuotePdf(input);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  const base = (input.companyName || "cotizacion").replace(/\s+/g, "_");
  a.download = `${base}_${input.date}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
