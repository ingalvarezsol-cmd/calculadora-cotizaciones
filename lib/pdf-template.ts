import type { Template } from "@pdfme/common";
import { COGNORA_LOGO_DATA_URL } from "./pdf-logo";

/**
 * ============================================================
 *  AGENCY BRANDING — edítalo aquí cuando tengas nombre/logo reales
 * ============================================================
 *  - AGENCY_NAME: nombre que aparece arriba del PDF
 *  - AGENCY_TAGLINE: bajada corta debajo del nombre
 *  - AGENCY_CONTACT: línea de contacto del footer
 *  - LOGO_DATA_URL: data URL (base64) del logo en PNG/JPG/SVG.
 *      Para usar tu logo real, convierte el archivo a base64
 *      (ej. https://www.base64-image.de/) y pega el string entero aquí.
 *      Si lo dejas como `null`, se dibuja el nombre de la agencia
 *      en la esquina superior izquierda como tipografía.
 * ============================================================
 */
export const AGENCY_NAME = "Cognora";
export const AGENCY_TAGLINE = "Automatización empresarial con IA";
export const AGENCY_CONTACT = "hola@cognora.ai · cognora.ai";
export const LOGO_DATA_URL: string | null = COGNORA_LOGO_DATA_URL;

/* A4: 210 x 297 mm */
const MARGIN_X = 18;
const PAGE_W = 210;

/**
 * Template schema used by pdfme. Each string in `content` is
 * replaced by the matching key from the `inputs` object at generation.
 */
export const quoteTemplate: Template = {
  basePdf: {
    width: 210,
    height: 297,
    padding: [0, 0, 0, 0],
  },
  schemas: [
    [
      /* ============ HEADER STRIP (accent bar at top) ============ */
      {
        name: "headerStrip",
        type: "rectangle",
        position: { x: 0, y: 0 },
        width: PAGE_W,
        height: 6,
        color: "#0F172A",
        borderWidth: 0,
      },

      /* ============ AGENCY BRANDING ============ */
      {
        name: "agencyLogo",
        type: "image",
        position: { x: MARGIN_X, y: 11 },
        width: 14,
        height: 14,
      },
      {
        name: "agencyName",
        type: "text",
        position: { x: MARGIN_X + 17, y: 14 },
        width: 73,
        height: 8,
        fontSize: 16,
        fontColor: "#0F172A",
        alignment: "left",
        fontName: "NotoSerifBold",
      },
      {
        name: "agencyTagline",
        type: "text",
        position: { x: MARGIN_X + 17, y: 22 },
        width: 73,
        height: 5,
        fontSize: 9,
        fontColor: "#64748B",
        alignment: "left",
      },

      /* ============ QUOTE META (top right) ============ */
      {
        name: "quoteLabel",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 70, y: 14 },
        width: 70,
        height: 6,
        fontSize: 10,
        fontColor: "#64748B",
        alignment: "right",
        characterSpacing: 2,
      },
      {
        name: "quoteId",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 70, y: 20 },
        width: 70,
        height: 6,
        fontSize: 12,
        fontColor: "#0F172A",
        alignment: "right",
        fontName: "NotoSerifBold",
      },
      {
        name: "quoteDate",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 70, y: 26 },
        width: 70,
        height: 5,
        fontSize: 9,
        fontColor: "#64748B",
        alignment: "right",
      },

      /* ============ DIVIDER ============ */
      {
        name: "div1",
        type: "line",
        position: { x: MARGIN_X, y: 36 },
        width: PAGE_W - MARGIN_X * 2,
        height: 0.3,
        color: "#E2E8F0",
      },

      /* ============ CLIENT BLOCK ============ */
      {
        name: "clientTitle",
        type: "text",
        position: { x: MARGIN_X, y: 42 },
        width: 90,
        height: 5,
        fontSize: 8,
        fontColor: "#64748B",
        characterSpacing: 2,
      },
      {
        name: "companyName",
        type: "text",
        position: { x: MARGIN_X, y: 48 },
        width: 90,
        height: 7,
        fontSize: 14,
        fontColor: "#0F172A",
        fontName: "NotoSerifBold",
      },
      {
        name: "clientName",
        type: "text",
        position: { x: MARGIN_X, y: 56 },
        width: 90,
        height: 5,
        fontSize: 10,
        fontColor: "#334155",
      },

      /* ============ SERVICE SUMMARY (right) ============ */
      {
        name: "serviceTitle",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 90, y: 42 },
        width: 90,
        height: 5,
        fontSize: 8,
        fontColor: "#64748B",
        characterSpacing: 2,
        alignment: "right",
      },
      {
        name: "serviceName",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 90, y: 48 },
        width: 90,
        height: 7,
        fontSize: 14,
        fontColor: "#0F172A",
        fontName: "NotoSerifBold",
        alignment: "right",
      },
      {
        name: "serviceTier",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 90, y: 56 },
        width: 90,
        height: 5,
        fontSize: 10,
        fontColor: "#334155",
        alignment: "right",
      },

      /* ============ LINE ITEMS TABLE ============ */
      {
        name: "itemsTable",
        type: "table",
        position: { x: MARGIN_X, y: 72 },
        width: PAGE_W - MARGIN_X * 2,
        height: 50, // auto-expands
        showHead: true,
        head: ["Concepto", "Detalle", "Importe (USD)"],
        headWidthPercentages: [38, 42, 20],
        fontName: "NotoSerifRegular",
        tableStyles: {
          borderColor: "#E2E8F0",
          borderWidth: 0.2,
        },
        headStyles: {
          fontName: "NotoSerifBold",
          fontSize: 9,
          characterSpacing: 1,
          alignment: "left",
          verticalAlignment: "middle",
          fontColor: "#FFFFFF",
          backgroundColor: "#0F172A",
          borderColor: "#0F172A",
          borderWidth: { top: 0.2, right: 0.2, bottom: 0.2, left: 0.2 },
          padding: { top: 3, right: 4, bottom: 3, left: 4 },
        },
        bodyStyles: {
          fontName: "NotoSerifRegular",
          fontSize: 9,
          alignment: "left",
          verticalAlignment: "middle",
          fontColor: "#0F172A",
          backgroundColor: "",
          alternateBackgroundColor: "#F8FAFC",
          borderColor: "#E2E8F0",
          borderWidth: { top: 0.1, right: 0.1, bottom: 0.1, left: 0.1 },
          padding: { top: 3, right: 4, bottom: 3, left: 4 },
        },
        columnStyles: {
          alignment: { "2": "right" },
        },
        content: "[]",
      },

      /* ============ TOTALS (right side) — labels ============ */
      {
        name: "subtotalLabel",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 90, y: 200 },
        width: 55,
        height: 5,
        fontSize: 9,
        fontColor: "#64748B",
        alignment: "right",
      },
      {
        name: "subtotalValue",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 35, y: 200 },
        width: 35,
        height: 5,
        fontSize: 9,
        fontColor: "#0F172A",
        alignment: "right",
        fontName: "NotoSerifRegular",
      },
      {
        name: "discountLabel",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 90, y: 206 },
        width: 55,
        height: 5,
        fontSize: 9,
        fontColor: "#64748B",
        alignment: "right",
      },
      {
        name: "discountValue",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 35, y: 206 },
        width: 35,
        height: 5,
        fontSize: 9,
        fontColor: "#B91C1C",
        alignment: "right",
        fontName: "NotoSerifRegular",
      },
      {
        name: "ivaLabel",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 90, y: 212 },
        width: 55,
        height: 5,
        fontSize: 9,
        fontColor: "#64748B",
        alignment: "right",
      },
      {
        name: "ivaValue",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 35, y: 212 },
        width: 35,
        height: 5,
        fontSize: 9,
        fontColor: "#0F172A",
        alignment: "right",
      },

      /* ============ TOTAL BOX (impl) ============ */
      {
        name: "totalBox",
        type: "rectangle",
        position: { x: PAGE_W - MARGIN_X - 90, y: 220 },
        width: 90,
        height: 14,
        color: "#0F172A",
        borderWidth: 0,
      },
      {
        name: "totalLabel",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 88, y: 222 },
        width: 50,
        height: 5,
        fontSize: 8,
        fontColor: "#94A3B8",
        characterSpacing: 2,
        alignment: "left",
      },
      {
        name: "totalValue",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 88, y: 227 },
        width: 86,
        height: 7,
        fontSize: 16,
        fontColor: "#FFFFFF",
        fontName: "NotoSerifBold",
        alignment: "right",
      },

      /* ============ MAINTENANCE BOX ============ */
      {
        name: "maintBoxBorder",
        type: "rectangle",
        position: { x: MARGIN_X, y: 220 },
        width: 80,
        height: 14,
        color: "#FFFFFF",
        borderColor: "#CBD5E1",
        borderWidth: 0.3,
      },
      {
        name: "maintLabel",
        type: "text",
        position: { x: MARGIN_X + 2, y: 222 },
        width: 60,
        height: 5,
        fontSize: 8,
        fontColor: "#64748B",
        characterSpacing: 2,
      },
      {
        name: "maintValue",
        type: "text",
        position: { x: MARGIN_X + 2, y: 227 },
        width: 76,
        height: 7,
        fontSize: 14,
        fontColor: "#0F172A",
        fontName: "NotoSerifBold",
        alignment: "left",
      },

      /* ============ PAYMENT TERMS ============ */
      {
        name: "termsTitle",
        type: "text",
        position: { x: MARGIN_X, y: 242 },
        width: 174,
        height: 5,
        fontSize: 8,
        fontColor: "#64748B",
        characterSpacing: 2,
      },
      {
        name: "termsBody",
        type: "text",
        position: { x: MARGIN_X, y: 248 },
        width: 174,
        height: 18,
        fontSize: 9,
        fontColor: "#334155",
        lineHeight: 1.4,
      },

      /* ============ FOOTER ============ */
      {
        name: "footerDivider",
        type: "line",
        position: { x: MARGIN_X, y: 278 },
        width: PAGE_W - MARGIN_X * 2,
        height: 0.3,
        color: "#E2E8F0",
      },
      {
        name: "footerLeft",
        type: "text",
        position: { x: MARGIN_X, y: 282 },
        width: 100,
        height: 5,
        fontSize: 8,
        fontColor: "#94A3B8",
      },
      {
        name: "footerRight",
        type: "text",
        position: { x: PAGE_W - MARGIN_X - 100, y: 282 },
        width: 100,
        height: 5,
        fontSize: 8,
        fontColor: "#94A3B8",
        alignment: "right",
      },
    ],
  ],
};
