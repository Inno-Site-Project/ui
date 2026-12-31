"use client";

import * as React from "react";
import { CheckCircle2, AlertTriangle, Info, X, XCircle } from "lucide-react";
import { cn } from "../lib/utils";
import { useUiText } from "./locale";

type ToastTone = "success" | "error" | "info" | "warning";
type ToastItem = { id: number; title: string; description?: string; tone: ToastTone; action?: { label: string; onClick: () => void } };

const Ctx = React.createContext<(t: Omit<ToastItem, "id" | "tone"> & { tone?: ToastTone }) => void>(() => {});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const text = useUiText();
  const [items, setItems] = React.useState<ToastItem[]>([]);
  const push = React.useCallback((t: Omit<ToastItem, "id" | "tone"> & { tone?: ToastTone }) => {
    const id = Date.now() + Math.random();
    setItems((s) => [...s.slice(-3), { id, tone: "success", ...t }]);
    setTimeout(() => setItems((s) => s.filter((x) => x.id !== id)), 4500);
  }, []);
  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed right-4 bottom-4 z-[100] flex w-[360px] max-w-[calc(100%-2rem)] flex-col gap-2" role="status" aria-live="polite">
        {items.map((t) => {
          const Icon = { success: CheckCircle2, error: XCircle, info: Info, warning: AlertTriangle }[t.tone];
          const color = { success: "text-success", error: "text-danger", info: "text-info", warning: "text-warning" }[t.tone];
          return (
            <div key={t.id} className="pointer-events-auto flex items-start gap-3 rounded-xl bg-popover p-4 shadow-pop animate-in slide-in-from-bottom-2 fade-in-0">
              <Icon className={cn("mt-px size-5 shrink-0", color)} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{t.title}</p>
                {t.description && <p className="mt-0.5 text-sm text-muted-foreground">{t.description}</p>}
                {t.action && (
                  <button className="mt-1.5 cursor-pointer text-sm font-semibold text-brand-soft-foreground hover:underline" onClick={t.action.onClick}>
                    {t.action.label}
                  </button>
                )}
              </div>
              <button className="cursor-pointer text-muted-foreground hover:text-foreground" onClick={() => setItems((s) => s.filter((x) => x.id !== t.id))} aria-label={text.close}>
                <X className="size-4" />
              </button>
            </div>
          );
        })}
      </div>
    </Ctx.Provider>
  );
}

export const useToast = () => React.useContext(Ctx);
