"use client";

import { motion } from "framer-motion";
import type { ROIResult } from "@/lib/roi";
import { formatUSD } from "@/lib/pricing";

interface ROIChartProps {
  result: ROIResult;
}

export function ROIChart({ result }: ROIChartProps) {
  const { series, breakevenMonths } = result;
  const W = 640;
  const H = 260;
  const padX = 40;
  const padY = 24;
  const innerW = W - padX * 2;
  const innerH = H - padY * 2;

  const maxVal = Math.max(
    ...series.map((s) => Math.max(s.cumulativeCost, s.cumulativeSavings)),
    1,
  );
  const x = (m: number) => padX + (m / 24) * innerW;
  const y = (v: number) => padY + innerH - (v / maxVal) * innerH;

  const savingsPath = buildPath(series.map((s) => [x(s.month), y(s.cumulativeSavings)]));
  const costPath = buildPath(series.map((s) => [x(s.month), y(s.cumulativeCost)]));
  const savingsArea = `${savingsPath} L ${x(24)} ${y(0)} L ${x(0)} ${y(0)} Z`;

  const breakevenX =
    breakevenMonths != null && breakevenMonths <= 24 ? x(breakevenMonths) : null;

  // Find the y at breakeven for the marker
  const breakevenY =
    breakevenMonths != null && breakevenMonths <= 24
      ? y(result.series[0].cumulativeCost + result.netMonthlySavings * breakevenMonths + 0)
      : null;
  // The intersection value equals cumulativeCost at that point
  const breakevenValue =
    breakevenMonths != null
      ? result.series[0].cumulativeCost +
        (result.series[1].cumulativeCost - result.series[0].cumulativeCost) *
          breakevenMonths
      : null;
  const markerY = breakevenValue != null ? y(breakevenValue) : breakevenY;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label="Gráfica de breakeven: costo acumulado vs. ahorro acumulado en 24 meses"
      >
        <defs>
          <linearGradient id="savings-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="savings-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>

        {/* Y grid */}
        {[0.25, 0.5, 0.75, 1].map((t) => (
          <line
            key={t}
            x1={padX}
            x2={W - padX}
            y1={padY + innerH * (1 - t)}
            y2={padY + innerH * (1 - t)}
            stroke="rgba(255,255,255,0.04)"
            strokeDasharray="2 4"
          />
        ))}

        {/* X axis labels */}
        {[0, 6, 12, 18, 24].map((m) => (
          <g key={m}>
            <line
              x1={x(m)}
              x2={x(m)}
              y1={padY + innerH}
              y2={padY + innerH + 4}
              stroke="rgba(255,255,255,0.2)"
            />
            <text
              x={x(m)}
              y={padY + innerH + 18}
              textAnchor="middle"
              fontSize="10"
              fill="rgba(164,169,199,0.8)"
              fontFamily="var(--font-mono)"
            >
              {m}m
            </text>
          </g>
        ))}

        {/* Savings filled area */}
        <motion.path
          d={savingsArea}
          fill="url(#savings-fill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />

        {/* Cost line (dashed) */}
        <motion.path
          key={`cost-${maxVal}`}
          d={costPath}
          fill="none"
          stroke="rgba(236,72,153,0.7)"
          strokeWidth="2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Savings line */}
        <motion.path
          key={`sav-${maxVal}`}
          d={savingsPath}
          fill="none"
          stroke="url(#savings-stroke)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Breakeven marker */}
        {breakevenX != null && markerY != null && (
          <g>
            <motion.line
              x1={breakevenX}
              x2={breakevenX}
              y1={padY}
              y2={padY + innerH}
              stroke="rgba(139,92,246,0.4)"
              strokeDasharray="2 3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            />
            <motion.circle
              cx={breakevenX}
              cy={markerY}
              r="6"
              fill="#05060a"
              stroke="#8b5cf6"
              strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: "spring", stiffness: 300 }}
            />
            <motion.circle
              cx={breakevenX}
              cy={markerY}
              r="12"
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="1"
              initial={{ opacity: 0.8, scale: 0.8 }}
              animate={{ opacity: 0, scale: 2 }}
              transition={{ delay: 1.1, duration: 1.4, repeat: Infinity }}
            />
            <text
              x={breakevenX}
              y={padY - 8}
              textAnchor="middle"
              fontSize="10"
              fill="#c4b5fd"
              fontFamily="var(--font-mono)"
              fontWeight="600"
            >
              Breakeven · mes {(breakevenMonths as number).toFixed(1)}
            </text>
          </g>
        )}
      </svg>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-foam-dim">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-6 rounded bg-gradient-to-r from-cyan-neon to-violet-neon" />
          Ahorro acumulado
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-6 rounded border-t border-dashed border-magenta-neon/80" />
          Inversión acumulada (impl + mantto)
        </span>
        <span className="ml-auto font-mono">
          Máx: {formatUSD(maxVal)}
        </span>
      </div>
    </div>
  );
}

function buildPath(points: [number, number][]): string {
  if (!points.length) return "";
  return points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`)
    .join(" ");
}
