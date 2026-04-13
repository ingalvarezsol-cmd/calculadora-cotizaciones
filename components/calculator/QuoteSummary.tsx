"use client";

import { motion } from "framer-motion";
import { EXTRAS, TIER_BY_ID } from "@/lib/constants";
import { formatUSD } from "@/lib/pricing";
import type { ExtraId, QuoteTotals, TierId } from "@/types/quote";
import { AnimatedNumber } from "./AnimatedNumber";

interface QuoteSummaryProps {
  clientName: string;
  companyName: string;
  date: string;
  tierId: TierId;
  extraIds: ExtraId[];
  totals: QuoteTotals;
  variant?: "sticky" | "invoice";
  id?: string;
}

export function QuoteSummary({
  clientName,
  companyName,
  date,
  tierId,
  extraIds,
  totals,
  variant = "sticky",
  id,
}: QuoteSummaryProps) {
  const tier = TIER_BY_ID[tierId];
  const selectedExtras = EXTRAS.filter((e) => extraIds.includes(e.id));
  const implExtras = selectedExtras.filter((e) => e.kind === "implementation");
  const priority = selectedExtras.find((e) => e.id === "priority-support");

  const isInvoice = variant === "invoice";

  return (
    <div
      id={id}
      className={[
        "glass-strong relative overflow-hidden rounded-3xl p-6",
        isInvoice ? "" : "sticky top-6",
      ].join(" ")}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-neon to-transparent" />

      <header className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-neon">
            Cotización
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-foam">
            {companyName || "Empresa del cliente"}
          </h3>
          <p className="text-sm text-foam-dim">
            {clientName || "Nombre del cliente"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-[0.2em] text-foam-dim">
            Fecha
          </p>
          <p className="font-mono text-sm text-foam">{formatDate(date)}</p>
        </div>
      </header>

      {/* Line items */}
      <div className="space-y-2 border-y border-white/5 py-4 text-sm">
        <Row label={`Chatbot · ${tier.label}`} sub={tier.rangeLabel}>
          <span className="font-mono text-foam">{formatUSD(totals.basePrice)}</span>
        </Row>

        {implExtras.map((e) => (
          <Row key={e.id} label={e.label} sub="Extra · implementación">
            <span className="font-mono text-foam">+{formatUSD(e.price)}</span>
          </Row>
        ))}

        {totals.extrasDiscount > 0 && (
          <Row
            label="Descuento por volumen de extras"
            sub="10% aplicado (≥3 extras)"
          >
            <span className="font-mono text-magenta-neon">
              −{formatUSD(totals.extrasDiscount)}
            </span>
          </Row>
        )}

        {priority && (
          <Row label={priority.label} sub="Extra · mensual">
            <span className="font-mono text-foam">
              +{formatUSD(priority.price)}/mes
            </span>
          </Row>
        )}
      </div>

      {/* Totals */}
      <div className="mt-4 space-y-3">
        <SmallLine label="Subtotal implementación" value={totals.implSubtotal} />
        <SmallLine label="IVA (16%)" value={totals.implIVA} />
        <motion.div
          layout
          className="rounded-2xl bg-gradient-to-br from-cyan-neon/15 via-violet-neon/10 to-transparent p-4"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-neon">
            Total implementación
          </p>
          <p className="mt-1 font-mono text-3xl font-bold text-foam">
            <AnimatedNumber value={totals.implTotal} decimals={2} />
            <span className="ml-1 text-xs text-foam-dim">USD</span>
          </p>
          <p className="mt-2 text-xs text-foam-dim">
            50% anticipo ({formatUSD(totals.deposit)}) · 50% entrega (
            {formatUSD(totals.finalPayment)})
          </p>
        </motion.div>

        <motion.div
          layout
          className="rounded-2xl border border-white/10 p-4"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-violet-neon">
            Mantenimiento mensual
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-foam">
            <AnimatedNumber value={totals.maintenanceTotal} decimals={2} />
            <span className="ml-1 text-xs text-foam-dim">USD / mes</span>
          </p>
          <p className="mt-1 text-xs text-foam-dim">
            Base {formatUSD(totals.maintenanceBase)}
            {totals.maintenancePriority > 0 && (
              <> + soporte 24/7 {formatUSD(totals.maintenancePriority)}</>
            )}{" "}
            + IVA
          </p>
        </motion.div>
      </div>

      {isInvoice && (
        <footer className="mt-6 border-t border-white/5 pt-4 text-[11px] text-foam-dim">
          Precios en USD. IVA mexicano del 16% incluido. Cotización válida por
          30 días desde la fecha de emisión.
        </footer>
      )}
    </div>
  );
}

function Row({
  label,
  sub,
  children,
}: {
  label: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="truncate text-foam">{label}</p>
        {sub && <p className="text-[11px] text-foam-dim">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

function SmallLine({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-foam-dim">{label}</span>
      <span className="font-mono text-foam">{formatUSD(value)}</span>
    </div>
  );
}

function formatDate(iso: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
