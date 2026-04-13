"use client";

import { motion } from "framer-motion";
import { Clock, DollarSign, Percent, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import { computeROI } from "@/lib/roi";
import { formatUSD } from "@/lib/pricing";
import { AnimatedNumber } from "./AnimatedNumber";
import { ROIChart } from "./ROIChart";

export interface ROIState {
  ticketsPerMonth: number;
  costPerTicket: number;
  automationPct: number;
}

interface ROISimulatorProps {
  state: ROIState;
  onChange: (patch: Partial<ROIState>) => void;
  implTotal: number;
  monthlyMaintenance: number;
}

export function ROISimulator({
  state,
  onChange,
  implTotal,
  monthlyMaintenance,
}: ROISimulatorProps) {
  const result = useMemo(
    () =>
      computeROI({
        ...state,
        implTotal,
        monthlyMaintenance,
      }),
    [state, implTotal, monthlyMaintenance],
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField
          icon={<Clock className="size-4" />}
          label="Tickets / mes"
          value={state.ticketsPerMonth}
          min={0}
          max={50000}
          step={50}
          onChange={(v) => onChange({ ticketsPerMonth: v })}
          hint="Consultas que recibe tu equipo hoy"
          unit=""
        />
        <NumberField
          icon={<DollarSign className="size-4" />}
          label="Costo / ticket"
          value={state.costPerTicket}
          min={0}
          max={50}
          step={0.5}
          onChange={(v) => onChange({ costPerTicket: v })}
          hint="Tiempo humano en USD por ticket"
          unit="USD"
        />
        <SliderField
          icon={<Percent className="size-4" />}
          label="Automatización"
          value={state.automationPct}
          min={0}
          max={100}
          step={5}
          onChange={(v) => onChange({ automationPct: v })}
          hint="% que el chatbot resuelve solo"
        />
      </div>

      {/* Result cards */}
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr_1.2fr]">
        <StatCard
          tone="cyan"
          label="Ahorro mensual"
          primary={
            <AnimatedNumber
              value={result.grossMonthlySavings}
              decimals={0}
              className="font-mono text-3xl font-bold text-foam"
            />
          }
          sub={`Neto después de mantto: ${formatUSD(result.netMonthlySavings)}`}
        />
        <StatCard
          tone="violet"
          label="Se paga en"
          primary={
            result.breakevenMonths != null ? (
              <span className="font-mono text-3xl font-bold text-foam">
                <AnimatedNumber
                  value={result.breakevenMonths}
                  prefix=""
                  decimals={1}
                />
                <span className="ml-1 text-sm text-foam-dim">meses</span>
              </span>
            ) : (
              <span className="font-mono text-lg text-magenta-neon">
                Aumenta tickets o automatización
              </span>
            )
          }
          sub={
            result.breakevenDate
              ? `Estimado: ${result.breakevenDate.toLocaleDateString("es-MX", {
                  year: "numeric",
                  month: "short",
                })}`
              : "El ahorro aún no supera el mantenimiento"
          }
        />
        <StatCard
          tone="magenta"
          label="ROI a 12 meses"
          primary={
            <span className="font-mono text-3xl font-bold text-foam">
              <AnimatedNumber
                value={result.roi12m}
                prefix=""
                decimals={0}
                suffix="%"
              />
            </span>
          }
          sub={`A 24 meses: ${result.roi24m.toFixed(0)}% · ${Math.round(
            result.savedTickets,
          ).toLocaleString("es-MX")} tickets automatizados/mes`}
        />
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-5"
      >
        <div className="mb-3 flex items-center gap-2">
          <TrendingUp className="size-4 text-cyan-neon" />
          <h4 className="font-display text-sm font-semibold uppercase tracking-[0.2em]">
            Proyección 24 meses
          </h4>
        </div>
        <ROIChart result={result} />
      </motion.div>
    </div>
  );
}

function NumberField({
  icon,
  label,
  value,
  min,
  max,
  step,
  onChange,
  hint,
  unit,
}: {
  icon?: React.ReactNode;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  hint?: string;
  unit?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-foam-dim">
        {icon && <span className="text-cyan-neon">{icon}</span>}
        {label}
      </span>
      <div className="glass flex items-center gap-2 rounded-2xl px-4 py-3 transition-all focus-within:border-cyan-neon/50 focus-within:neon-cyan">
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) =>
            onChange(clamp(Number(e.target.value) || 0, min, max))
          }
          className="w-full bg-transparent font-mono text-lg font-semibold text-foam"
        />
        {unit && <span className="text-xs text-foam-dim">{unit}</span>}
      </div>
      {hint && <p className="mt-1 text-[11px] text-foam-dim">{hint}</p>}
    </label>
  );
}

function SliderField({
  icon,
  label,
  value,
  min,
  max,
  step,
  onChange,
  hint,
}: {
  icon?: React.ReactNode;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  hint?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-foam-dim">
        {icon && <span className="text-cyan-neon">{icon}</span>}
        {label}
      </span>
      <div className="glass rounded-2xl px-4 py-3">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="font-mono text-lg font-semibold text-foam">
            {value}%
          </span>
          <span className="text-[10px] text-foam-dim">{min}–{max}%</span>
        </div>
        <div
          className="relative h-2 rounded-full bg-white/5"
          style={
            {
              // no-op; kept for potential inline expansion
            } as React.CSSProperties
          }
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan-neon to-violet-neon"
            style={{ width: `${pct}%` }}
          />
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
          <div
            className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${pct}%` }}
          >
            <span className="block size-4 rounded-full bg-foam shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
          </div>
        </div>
      </div>
      {hint && <p className="mt-1 text-[11px] text-foam-dim">{hint}</p>}
    </label>
  );
}

function StatCard({
  tone,
  label,
  primary,
  sub,
}: {
  tone: "cyan" | "violet" | "magenta";
  label: string;
  primary: React.ReactNode;
  sub?: string;
}) {
  const toneClass =
    tone === "cyan"
      ? "from-cyan-neon/15 to-transparent border-cyan-neon/30"
      : tone === "violet"
        ? "from-violet-neon/15 to-transparent border-violet-neon/30"
        : "from-magenta-neon/15 to-transparent border-magenta-neon/30";
  const toneText =
    tone === "cyan"
      ? "text-cyan-neon"
      : tone === "violet"
        ? "text-violet-neon"
        : "text-magenta-neon";
  return (
    <motion.div
      layout
      className={`glass rounded-2xl border bg-gradient-to-br p-5 ${toneClass}`}
    >
      <p
        className={`text-[10px] font-bold uppercase tracking-[0.25em] ${toneText}`}
      >
        {label}
      </p>
      <div className="mt-2">{primary}</div>
      {sub && <p className="mt-2 text-xs text-foam-dim">{sub}</p>}
    </motion.div>
  );
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}
