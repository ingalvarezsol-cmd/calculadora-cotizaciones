"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Brain,
  Check,
  Languages,
  Plug,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { EXTRAS, EXTRAS_DISCOUNT_THRESHOLD } from "@/lib/constants";
import { formatUSD } from "@/lib/pricing";
import type { Extra, ExtraId } from "@/types/quote";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Languages,
  Plug,
  Brain,
  ShieldCheck,
  BarChart3,
};

interface ExtrasGridProps {
  selected: ExtraId[];
  onToggle: (id: ExtraId) => void;
}

export function ExtrasGrid({ selected, onToggle }: ExtrasGridProps) {
  const count = selected.length;
  const discountActive = count >= EXTRAS_DISCOUNT_THRESHOLD;
  const remaining = Math.max(0, EXTRAS_DISCOUNT_THRESHOLD - count);

  return (
    <div className="space-y-5">
      <DiscountHint
        count={count}
        remaining={remaining}
        active={discountActive}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {EXTRAS.map((extra) => (
          <ExtraChip
            key={extra.id}
            extra={extra}
            isOn={selected.includes(extra.id)}
            onToggle={() => onToggle(extra.id)}
          />
        ))}
      </div>
    </div>
  );
}

function DiscountHint({
  count,
  remaining,
  active,
}: {
  count: number;
  remaining: number;
  active: boolean;
}) {
  return (
    <div
      className={[
        "glass flex items-center gap-3 rounded-2xl px-4 py-3 transition-all",
        active ? "border-magenta-neon/40 neon-violet" : "",
      ].join(" ")}
    >
      <Sparkles
        className={["size-4", active ? "text-magenta-neon" : "text-foam-dim"].join(" ")}
      />
      <AnimatePresence mode="wait">
        <motion.p
          key={active ? "on" : `off-${remaining}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="text-sm text-foam-dim"
        >
          {active ? (
            <>
              <span className="text-foam font-medium">¡Descuento activo!</span>{" "}
              10% off sobre extras por agregar {count} opciones.
            </>
          ) : remaining === 0 ? (
            <>Agrega extras para personalizar tu cotización.</>
          ) : (
            <>
              Agrega {remaining} extra{remaining > 1 ? "s" : ""} más para
              desbloquear{" "}
              <span className="text-foam font-medium">10% de descuento</span>.
            </>
          )}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function ExtraChip({
  extra,
  isOn,
  onToggle,
}: {
  extra: Extra;
  isOn: boolean;
  onToggle: () => void;
}) {
  const Icon = ICONS[extra.icon] ?? Sparkles;
  const isMaintenance = extra.kind === "maintenance";

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={[
        "glass group relative overflow-hidden rounded-2xl p-4 text-left transition-all",
        isOn
          ? isMaintenance
            ? "border-magenta-neon/50 neon-violet"
            : "border-cyan-neon/50 neon-cyan"
          : "hover:border-white/20",
      ].join(" ")}
    >
      <div className="flex items-start gap-3">
        <div
          className={[
            "grid size-10 shrink-0 place-items-center rounded-xl transition-all",
            isOn
              ? isMaintenance
                ? "bg-magenta-neon/20 text-magenta-neon"
                : "bg-cyan-neon/20 text-cyan-neon"
              : "bg-white/5 text-foam-dim",
          ].join(" ")}
        >
          <Icon className="size-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="font-medium text-foam">{extra.label}</p>
            <motion.div
              initial={false}
              animate={{ scale: isOn ? 1 : 0, opacity: isOn ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className={[
                "grid size-5 place-items-center rounded-full",
                isMaintenance ? "bg-magenta-neon" : "bg-cyan-neon",
              ].join(" ")}
            >
              <Check className="size-3 text-night" strokeWidth={3} />
            </motion.div>
          </div>
          <p className="mt-1 text-xs text-foam-dim">{extra.description}</p>
          <p className="mt-2 font-mono text-sm text-foam">
            +{formatUSD(extra.price)}
            <span className="ml-1 text-[10px] uppercase tracking-wider text-foam-dim">
              {isMaintenance ? "/ mes" : "único"}
            </span>
          </p>
        </div>
      </div>
    </motion.button>
  );
}
