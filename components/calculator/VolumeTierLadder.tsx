"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { useRef } from "react";
import { TIERS } from "@/lib/constants";
import { formatUSD } from "@/lib/pricing";
import type { Tier, TierId } from "@/types/quote";

interface VolumeTierLadderProps {
  value: TierId;
  onChange: (id: TierId) => void;
}

export function VolumeTierLadder({ value, onChange }: VolumeTierLadderProps) {
  const activeIndex = TIERS.findIndex((t) => t.id === value);

  return (
    <div
      className="relative"
      style={{ perspective: "1400px", perspectiveOrigin: "50% 120%" }}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((tier, i) => {
          const isActive = tier.id === value;
          const distance = i - activeIndex;
          return (
            <TierCard
              key={tier.id}
              tier={tier}
              index={i}
              isActive={isActive}
              distance={distance}
              onSelect={() => onChange(tier.id)}
            />
          );
        })}
      </div>
    </div>
  );
}

function TierCard({
  tier,
  index,
  isActive,
  distance,
  onSelect,
}: {
  tier: Tier;
  index: number;
  isActive: boolean;
  distance: number;
  onSelect: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMove = (e: React.PointerEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // Staircase baseline: each tier tilts slightly and sits at a different Y
  // offset unless active (active is centered & elevated).
  const baseRotateY = isActive ? 0 : distance * -6;
  const baseTranslateY = isActive ? -12 : Math.abs(distance) * 4;
  const baseScale = isActive ? 1.03 : 0.97;

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onSelect}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      initial={false}
      animate={{
        rotateY: baseRotateY,
        y: baseTranslateY,
        scale: baseScale,
      }}
      transition={{ type: "spring", stiffness: 180, damping: 22 }}
      style={{
        rotateX: isActive ? rotateX : 0,
        rotateY: isActive ? rotateY : baseRotateY,
        transformStyle: "preserve-3d",
      }}
      className={[
        "glass group relative isolate overflow-hidden rounded-3xl p-5 text-left transition-all",
        isActive ? "neon-cyan border-cyan-neon/50" : "hover:border-white/20",
      ].join(" ")}
    >
      {/* Tier step number */}
      <div
        className="pointer-events-none absolute right-4 top-4 font-mono text-[10px] uppercase tracking-[0.25em] text-foam-dim"
        style={{ transform: "translateZ(20px)" }}
      >
        0{index + 1}
      </div>

      {/* Active badge */}
      {isActive && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-cyan-neon/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-neon"
          style={{ transform: "translateZ(30px)" }}
        >
          <Check className="size-3" strokeWidth={3} />
          Tu selección
        </motion.div>
      )}

      {/* Content */}
      <div
        className="relative mt-10 space-y-3"
        style={{ transform: "translateZ(20px)" }}
      >
        <div>
          <p
            className={[
              "font-display text-2xl font-semibold leading-tight",
              isActive ? "text-gradient" : "text-foam",
            ].join(" ")}
          >
            {tier.label}
          </p>
          <p className="mt-1 text-xs text-foam-dim">{tier.rangeLabel}</p>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="font-mono text-2xl font-bold text-foam">
            {formatUSD(tier.price)}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-foam-dim">
            USD impl.
          </span>
        </div>

        <div className="flex items-center gap-1 text-[11px] text-foam-dim">
          <span className="font-mono">+{formatUSD(tier.price * 0.1)}</span>
          <span>/ mes mantenimiento</span>
        </div>
      </div>

      {/* Glow base */}
      {isActive && (
        <motion.div
          layoutId="tier-ladder-glow"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-cyan-neon/10 via-violet-neon/5 to-transparent"
        />
      )}

      {/* Reflection strip */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        style={{ transform: "translateZ(5px)" }}
      />
    </motion.button>
  );
}
