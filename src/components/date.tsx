"use client";

import * as React from "react";
import { Popover as P } from "radix-ui";
import { CalendarDays, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { cn } from "../lib/utils";
import { formatDate, useUiLocale, useUiText } from "./locale";
import { Select } from "./select";
import { useControlled } from "./use-controlled";

/* ---------- Календарь и выбор даты/времени (InnoMart UI) ----------
   Вместо системных <input type="date|time|datetime-local">.
   Значения строками в том же формате, что у системных полей:
   дата "2026-12-20", время "09:00", дата и время "2026-12-20T09:00". */

const pad = (n: number) => String(n).padStart(2, "0");
export const toISODate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export function parseISODate(s?: string): Date | undefined {
  const m = s?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : undefined;
}
export const formatDateRu = (d: Date) => formatDate(d, "ru");

export function Calendar({
  value,
  onChange,
  min,
  max,
  className,
}: {
  value?: string;
  onChange?: (value: string) => void;
  min?: string;
  max?: string;
  className?: string;
}) {
  const t = useUiText();
  const selected = parseISODate(value);
  const today = toISODate(new Date());
  const [view, setView] = React.useState(() => {
    const d = selected ?? new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const lead = (view.getDay() + 6) % 7; // понедельник первый
  const start = new Date(view.getFullYear(), view.getMonth(), 1 - lead);
  const days = Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
  const shift = (n: number) => setView(new Date(view.getFullYear(), view.getMonth() + n, 1));

  return (
    <div className={cn("w-[300px] p-4", className)}>
      <div className="mb-2 flex items-center justify-between">
        <button type="button" onClick={() => shift(-1)} aria-label={t.prevMonth} className="flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-surface-2 hover:text-foreground">
          <ChevronLeft className="size-4" />
        </button>
        <div className="text-base font-bold">
          {t.months[view.getMonth()]} {view.getFullYear()}
        </div>
        <button type="button" onClick={() => shift(1)} aria-label={t.nextMonth} className="flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-surface-2 hover:text-foreground">
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {t.week.map((w) => (
          <div key={w} className="flex h-8 items-center justify-center text-xs font-semibold text-muted-foreground">
            {w}
          </div>
        ))}
        {days.map((d) => {
          const iso = toISODate(d);
          const outside = d.getMonth() !== view.getMonth();
          const isSel = iso === value?.slice(0, 10);
          const disabled = (min && iso < min) || (max && iso > max);
          return (
            <button
              key={iso}
              type="button"
              disabled={!!disabled}
              onClick={() => onChange?.(iso)}
              className={cn(
                "relative flex size-[37px] cursor-pointer items-center justify-center rounded-[12px] text-sm font-semibold tabular-nums hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-35",
                outside && "text-muted-foreground/60",
                iso === today && !isSel && "font-semibold text-brand-soft-foreground after:absolute after:bottom-1 after:size-1 after:rounded-full after:bg-brand",
                isSel && "bg-primary font-semibold text-primary-foreground hover:bg-primary",
              )}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <div className="mt-2 flex justify-between border-t border-border pt-2">
        <button type="button" onClick={() => { onChange?.(today); setView(new Date(new Date().getFullYear(), new Date().getMonth(), 1)); }} className="cursor-pointer rounded-md px-2 py-1 text-[13px] font-semibold text-brand-soft-foreground hover:bg-brand-soft">
          {t.today}
        </button>
      </div>
    </div>
  );
}

const fieldClass =
  "flex h-[54px] w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg border-2 border-transparent bg-field px-3.5 text-left text-base outline-none transition-colors focus-visible:border-foreground data-[state=open]:border-foreground data-[state=open]:bg-card disabled:cursor-not-allowed disabled:opacity-60";

export function DatePicker({
  value,
  defaultValue,
  onChange,
  placeholder,
  min,
  max,
  disabled,
  name,
  className,
}: {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  min?: string;
  max?: string;
  disabled?: boolean;
  name?: string;
  className?: string;
}) {
  const [current, set] = useControlled(value, defaultValue ?? "", onChange);
  const t = useUiText();
  const locale = useUiLocale();
  const [open, setOpen] = React.useState(false);
  const d = parseISODate(current);
  return (
    <P.Root open={open} onOpenChange={setOpen}>
      <P.Trigger type="button" disabled={disabled} className={cn(fieldClass, className)}>
        <CalendarDays className="size-4 shrink-0 text-muted-foreground" />
        <span className={cn("truncate", !d && "text-muted-foreground")}>{d ? formatDate(d, locale) : (placeholder ?? t.chooseDate)}</span>
      </P.Trigger>
      {name && <input type="hidden" name={name} value={current} />}
      <P.Portal>
        <P.Content align="start" sideOffset={6} className="z-[70] rounded-[22px] bg-popover shadow-pop data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
          <Calendar value={current} min={min} max={max} onChange={(v) => { set(v); setOpen(false); }} />
        </P.Content>
      </P.Portal>
    </P.Root>
  );
}

const TIMES = Array.from({ length: 48 }, (_, i) => `${pad(Math.floor(i / 2))}:${i % 2 ? "30" : "00"}`);

export function TimePicker({
  value,
  defaultValue,
  onChange,
  step = 30,
  disabled,
  className,
}: {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  step?: 15 | 30 | 60;
  disabled?: boolean;
  className?: string;
}) {
  const [current, set] = useControlled(value, defaultValue ?? "09:00", onChange);
  const times = step === 30 ? TIMES : Array.from({ length: (24 * 60) / step }, (_, i) => `${pad(Math.floor((i * step) / 60))}:${pad((i * step) % 60)}`);
  const list = times.includes(current) ? times : [...times, current].sort();
  return (
    <div className={cn("relative", className)}>
      <Clock className="pointer-events-none absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
      <Select value={current} onValueChange={set} disabled={disabled} className="pl-9 tabular-nums">
        {list.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </Select>
    </div>
  );
}

export function DateTimePicker({
  value,
  defaultValue,
  onChange,
  disabled,
  className,
}: {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  const [current, set] = useControlled(value, defaultValue ?? "", onChange);
  const [date, time = "09:00"] = (current || "").split("T");
  return (
    <div className={cn("flex gap-2", className)}>
      <DatePicker value={date} onChange={(d) => set(`${d}T${time}`)} disabled={disabled} className="flex-1" />
      <TimePicker value={time} onChange={(t) => set(`${date || toISODate(new Date())}T${t}`)} disabled={disabled} className="w-32" />
    </div>
  );
}
