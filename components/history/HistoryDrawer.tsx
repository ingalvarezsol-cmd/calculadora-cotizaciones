"use client";

import { AnimatePresence, motion } from "framer-motion";
import { History, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { loadHistory, removeQuote } from "@/lib/storage";
import { formatUSD } from "@/lib/pricing";
import type { Quote } from "@/types/quote";

interface HistoryDrawerProps {
  open: boolean;
  onClose: () => void;
  onLoad: (q: Quote) => void;
  refreshKey?: number;
}

export function HistoryDrawer({
  open,
  onClose,
  onLoad,
  refreshKey = 0,
}: HistoryDrawerProps) {
  const [items, setItems] = useState<Quote[]>([]);

  useEffect(() => {
    if (open) setItems(loadHistory());
  }, [open, refreshKey]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-night/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
            className="glass-strong fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col"
          >
            <header className="flex items-center justify-between border-b border-white/5 p-5">
              <div className="flex items-center gap-2">
                <History className="size-4 text-cyan-neon" />
                <h2 className="font-display text-lg font-semibold">
                  Historial
                </h2>
                <span className="rounded-full bg-white/5 px-2 py-0.5 font-mono text-xs text-foam-dim">
                  {items.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="grid size-8 place-items-center rounded-full hover:bg-white/5"
                aria-label="Cerrar historial"
              >
                <X className="size-4" />
              </button>
            </header>
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {items.length === 0 ? (
                <p className="text-center text-sm text-foam-dim">
                  Aún no has guardado cotizaciones.
                </p>
              ) : (
                items.map((q) => (
                  <div
                    key={q.id}
                    className="glass group relative overflow-hidden rounded-2xl p-4"
                  >
                    <button
                      onClick={() => {
                        onLoad(q);
                        onClose();
                      }}
                      className="block w-full text-left"
                    >
                      <p className="font-display text-base font-medium text-foam">
                        {q.companyName || "Sin empresa"}
                      </p>
                      <p className="text-xs text-foam-dim">
                        {q.clientName || "—"} ·{" "}
                        {new Date(q.createdAt).toLocaleDateString("es-MX")}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-cyan-neon">
                          Total impl.
                        </span>
                        <span className="font-mono text-sm text-foam">
                          {formatUSD(q.totals.implTotal)}
                        </span>
                      </div>
                    </button>
                    <button
                      onClick={() => setItems(removeQuote(q.id))}
                      className="absolute right-3 top-3 grid size-8 place-items-center rounded-full opacity-0 transition-opacity hover:bg-magenta-neon/20 hover:text-magenta-neon group-hover:opacity-100"
                      aria-label="Eliminar"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
