"use client";

import { motion } from "framer-motion";
import { TIERS } from "@/lib/constants";
import { formatUSD } from "@/lib/pricing";
import type { TierId } from "@/types/quote";

interface VolumeTierStepperProps {
  value: TierId;
  onChange: (id: TierId) => void;
}

export function VolumeTierStepper({ value, onChange }: VolumeTierStepperProps) {
  const activeIndex = TIERS.findIndex((t) => t.id === value);

  return (
    <div className="space-y-5">
      {/* Rail */}
      <div className="relative">
        <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <motion.div
          className="absolute top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-cyan-neon via-violet-neon to-magenta-neon"
          initial={false}
          animate={{
            width: `${((activeIndex + 1) / TIERS.length) * 100}%`,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
        />
        <div className="relative grid grid-cols-4 gap-2">
          {TIERS.map((tier, i) => {
            const isActive = tier.id === value;
            const isPassed = i <= activeIndex;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onChange(tier.id)}
                className="group relative flex flex-col items-center gap-2"
              >
                <span
                  className={[
                    "relative grid size-10 place-items-center rounded-full transition-all duration-300",
                    isPassed
                      ? "bg-gradient-to-br from-cyan-neon to-violet-neon"
                      : "bg-white/5 border border-white/10",
                    isActive ? "pulse-neon scale-110" : "",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "size-2 rounded-full",
                      isPassed ? "bg-night" : "bg-foam-dim",
                    ].join(" ")}
                  />
                </span>
                <span
                  className={[
                    "text-[11px] font-medium uppercase tracking-[0.15em] transition-colors",
                    isActive ? "text-foam" : "text-foam-dim",
                  ].join(" ")}
                >
                  {tier.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail cards */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {TIERS.map((tier) => {
          const isActive = tier.id === value;
          return (
            <motion.button
              key={tier.id}
              type="button"
              onClick={() => onChange(tier.id)}
              whileHover={{ y: -2 }}
              className={[
                "glass relative overflow-hidden rounded-2xl p-4 text-left transition-all",
                isActive
                  ? "neon-cyan border-cyan-neon/40"
                  : "hover:border-white/20",
              ].join(" ")}
            >
              {isActive && (
                <motion.span
                  layoutId="tier-highlight"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-neon/10 via-violet-neon/5 to-transparent"
                />
              )}
              <div className="relative space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-neon">
                  {tier.label}
                </p>
                <p className="text-xs text-foam-dim">{tier.rangeLabel}</p>
                <p className="font-mono text-lg font-semibold text-foam">
                  {formatUSD(tier.price)}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
