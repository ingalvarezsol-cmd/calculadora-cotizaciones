"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, History, Loader2, RotateCcw, Save, Sparkles } from "lucide-react";
import { useMemo, useReducer, useState } from "react";
import { HistoryDrawer } from "@/components/history/HistoryDrawer";
import { computeQuote } from "@/lib/pricing";
import { downloadQuotePdf } from "@/lib/pdf";
import { saveQuote } from "@/lib/storage";
import type { ExtraId, Quote, TierId } from "@/types/quote";
import { ClientInfoForm } from "./ClientInfoForm";
import { ExtrasGrid } from "./ExtrasGrid";
import { QuoteSummary } from "./QuoteSummary";
import { ROISimulator, type ROIState } from "./ROISimulator";
import { VolumeTierLadder } from "./VolumeTierLadder";

type State = {
  clientName: string;
  companyName: string;
  date: string;
  tierId: TierId;
  extraIds: ExtraId[];
  roi: ROIState;
  view: "form" | "invoice";
};

type Action =
  | { type: "patch"; payload: Partial<Omit<State, "view" | "roi">> }
  | { type: "toggle-extra"; id: ExtraId }
  | { type: "patch-roi"; payload: Partial<ROIState> }
  | { type: "set-view"; view: State["view"] }
  | { type: "reset" }
  | { type: "load"; quote: Quote };

const today = () => new Date().toISOString().slice(0, 10);

const initial: State = {
  clientName: "",
  companyName: "",
  date: today(),
  tierId: "tier-2000",
  extraIds: [],
  roi: {
    ticketsPerMonth: 1000,
    costPerTicket: 3,
    automationPct: 70,
  },
  view: "form",
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "patch":
      return { ...state, ...action.payload };
    case "toggle-extra": {
      const has = state.extraIds.includes(action.id);
      return {
        ...state,
        extraIds: has
          ? state.extraIds.filter((x) => x !== action.id)
          : [...state.extraIds, action.id],
      };
    }
    case "patch-roi":
      return { ...state, roi: { ...state.roi, ...action.payload } };
    case "set-view":
      return { ...state, view: action.view };
    case "reset":
      return { ...initial, date: today() };
    case "load":
      return {
        ...state,
        clientName: action.quote.clientName,
        companyName: action.quote.companyName,
        date: action.quote.createdAt.slice(0, 10),
        tierId: action.quote.tierId,
        extraIds: action.quote.extraIds,
        view: "invoice",
      };
    default:
      return state;
  }
}

export function Calculator() {
  const [state, dispatch] = useReducer(reducer, initial);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyKey, setHistoryKey] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [currentQuoteId, setCurrentQuoteId] = useState<string>(() =>
    crypto.randomUUID(),
  );

  const totals = useMemo(
    () => computeQuote({ tierId: state.tierId, extraIds: state.extraIds }),
    [state.tierId, state.extraIds],
  );

  const handleSave = () => {
    const q: Quote = {
      id: currentQuoteId,
      createdAt: new Date(state.date).toISOString(),
      clientName: state.clientName,
      companyName: state.companyName,
      tierId: state.tierId,
      extraIds: state.extraIds,
      totals,
    };
    saveQuote(q);
    setHistoryKey((k) => k + 1);
  };

  const handleExport = async () => {
    try {
      setExporting(true);
      await downloadQuotePdf({
        quoteId: currentQuoteId,
        clientName: state.clientName,
        companyName: state.companyName,
        date: state.date,
        tierId: state.tierId,
        extraIds: state.extraIds,
        totals,
      });
    } catch (err) {
      console.error("PDF export failed:", err);
      alert("No se pudo generar el PDF. Revisa la consola para detalles.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <section className="relative mx-auto max-w-7xl px-5 py-10 sm:py-16">
      {/* Toolbar */}
      <div className="mb-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-cyan-neon to-violet-neon">
            <Sparkles className="size-5 text-night" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-neon">
              AI Agency
            </p>
            <p className="font-display text-lg font-semibold">Cotizador</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setHistoryOpen(true)}
            className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-all hover:border-cyan-neon/40"
          >
            <History className="size-4" />
            Historial
          </button>
          <button
            onClick={() => {
              dispatch({ type: "reset" });
              setCurrentQuoteId(crypto.randomUUID());
            }}
            className="glass grid size-10 place-items-center rounded-full transition-all hover:border-magenta-neon/40 hover:text-magenta-neon"
            aria-label="Reiniciar"
          >
            <RotateCcw className="size-4" />
          </button>
        </div>
      </div>

      {/* Hero */}
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 max-w-3xl"
      >
        <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          Cotiza tu{" "}
          <span className="text-gradient">chatbot con IA</span>
          <span className="block text-foam-dim text-4xl sm:text-5xl">
            en 30 segundos.
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-base text-foam-dim">
          Configura el volumen de conversaciones y los extras que necesita tu
          cliente. Obtén una cotización premium lista para enviar.
        </p>
      </motion.header>

      <AnimatePresence mode="wait">
        {state.view === "form" ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-8 lg:grid-cols-[1fr_420px]"
          >
            {/* Form column */}
            <div className="space-y-8">
              <Block
                step="01"
                title="Datos del cliente"
                subtitle="Para personalizar la cotización."
              >
                <ClientInfoForm
                  clientName={state.clientName}
                  companyName={state.companyName}
                  date={state.date}
                  onChange={(p) => dispatch({ type: "patch", payload: p })}
                />
              </Block>

              <Block
                step="02"
                title="Volumen de conversaciones"
                subtitle="Define el tier base según tráfico mensual."
              >
                <VolumeTierLadder
                  value={state.tierId}
                  onChange={(id) =>
                    dispatch({ type: "patch", payload: { tierId: id } })
                  }
                />
              </Block>

              <Block
                step="03"
                title="Extras opcionales"
                subtitle="Agrega 3+ para descuento automático."
              >
                <ExtrasGrid
                  selected={state.extraIds}
                  onToggle={(id) => dispatch({ type: "toggle-extra", id })}
                />
              </Block>

              <Block
                step="04"
                title="Simulador de ROI"
                subtitle="Muestra a tu cliente cuánto ahorrará y en cuántos meses recupera la inversión."
              >
                <ROISimulator
                  state={state.roi}
                  onChange={(p) => dispatch({ type: "patch-roi", payload: p })}
                  implTotal={totals.implTotal}
                  monthlyMaintenance={totals.maintenanceTotal}
                />
              </Block>

              <div className="flex justify-end pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => dispatch({ type: "set-view", view: "invoice" })}
                  className="group relative overflow-hidden rounded-full bg-gradient-to-r from-cyan-neon via-violet-neon to-magenta-neon px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-night shadow-[0_0_40px_-8px_rgba(139,92,246,0.6)] transition-all"
                >
                  Generar cotización →
                </motion.button>
              </div>
            </div>

            {/* Sticky summary */}
            <aside className="lg:block">
              <QuoteSummary
                clientName={state.clientName}
                companyName={state.companyName}
                date={state.date}
                tierId={state.tierId}
                extraIds={state.extraIds}
                totals={totals}
              />
            </aside>
          </motion.div>
        ) : (
          <motion.div
            key="invoice"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl space-y-6"
          >
            <QuoteSummary
              variant="invoice"
              clientName={state.clientName}
              companyName={state.companyName}
              date={state.date}
              tierId={state.tierId}
              extraIds={state.extraIds}
              totals={totals}
              id="invoice-content"
            />

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleExport}
                disabled={exporting}
                className="glass flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all hover:border-cyan-neon/50 hover:neon-cyan disabled:opacity-60"
              >
                {exporting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Generando PDF…
                  </>
                ) : (
                  <>
                    <Download className="size-4" /> Exportar PDF
                  </>
                )}
              </button>
              <button
                onClick={handleSave}
                className="glass flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all hover:border-violet-neon/50"
              >
                <Save className="size-4" /> Guardar en historial
              </button>
              <button
                onClick={() => dispatch({ type: "set-view", view: "form" })}
                className="flex items-center gap-2 rounded-full px-5 py-3 text-sm text-foam-dim transition-colors hover:text-foam"
              >
                ← Editar cotización
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <HistoryDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        onLoad={(q) => {
          dispatch({ type: "load", quote: q });
          setCurrentQuoteId(q.id);
        }}
        refreshKey={historyKey}
      />
    </section>
  );
}

function Block({
  step,
  title,
  subtitle,
  children,
}: {
  step: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-3xl p-6 sm:p-8"
    >
      <header className="mb-6 flex items-baseline gap-4">
        <span className="font-mono text-xs font-bold text-cyan-neon">{step}</span>
        <div>
          <h2 className="font-display text-xl font-semibold">{title}</h2>
          {subtitle && (
            <p className="text-sm text-foam-dim">{subtitle}</p>
          )}
        </div>
      </header>
      {children}
    </motion.section>
  );
}
