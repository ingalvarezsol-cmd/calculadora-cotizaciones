import type { Quote } from "@/types/quote";

const KEY = "cotizador_historial_v1";

export function loadHistory(): Quote[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Quote[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveQuote(q: Quote): Quote[] {
  const current = loadHistory();
  const next = [q, ...current].slice(0, 50);
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function removeQuote(id: string): Quote[] {
  const next = loadHistory().filter((q) => q.id !== id);
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function clearHistory() {
  localStorage.removeItem(KEY);
}
