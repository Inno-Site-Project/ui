"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "../lib/utils";
import { useUiText } from "./locale";
import { Avatar } from "./misc";

/* ---------- Пары «название — значение» ---------- */
export function DescriptionList({ items, className }: { items: { label: React.ReactNode; value: React.ReactNode }[]; className?: string }) {
  return (
    <dl className={cn("divide-y divide-border text-sm", className)}>
      {items.map((it, i) => (
        <div key={i} className="grid gap-1 py-3 sm:grid-cols-[minmax(120px,1fr)_2fr] sm:gap-4">
          <dt className="text-muted-foreground">{it.label}</dt>
          <dd className="min-w-0 font-medium break-words">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- Лента событий ---------- */
export type TimelineItem = { title: React.ReactNode; time?: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode; tone?: "neutral" | "brand" | "success" | "warning" | "danger" };

export function Timeline({ items, className }: { items: TimelineItem[]; className?: string }) {
  const tones = {
    neutral: "bg-surface-2 text-foreground-2",
    brand: "bg-brand-soft text-brand-soft-foreground",
    success: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning",
    danger: "bg-danger-soft text-danger",
  };
  return (
    <ol className={cn("grid", className)}>
      {items.map((it, i) => (
        <li key={i} className="relative flex gap-3 pb-5 last:pb-0">
          {i < items.length - 1 && <span aria-hidden className="absolute top-8 bottom-0 left-4 w-px bg-border" />}
          <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full [&_svg]:size-4", tones[it.tone ?? "neutral"])}>{it.icon ?? <span className="size-2 rounded-full bg-current" />}</span>
          <div className="min-w-0 flex-1 pt-1.5 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="font-semibold">{it.title}</span>
              {it.time && <span className="text-xs text-muted-foreground">{it.time}</span>}
            </div>
            {it.description && <div className="mt-0.5 text-[13px] text-muted-foreground">{it.description}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Группа аватаров ---------- */
export function AvatarGroup({ people, max = 4, size = 32, className }: { people: { name: string; src?: string }[]; max?: number; size?: number; className?: string }) {
  const rest = people.length - max;
  return (
    <span className={cn("inline-flex", className)}>
      {people.slice(0, max).map((p, i) => (
        <span key={i} title={p.name} className={cn("rounded-full ring-2 ring-card", i > 0 && "-ml-2")}>
          <Avatar name={p.name} src={p.src} size={size} className="align-top" />
        </span>
      ))}
      {rest > 0 && (
        <span className="-ml-2 inline-flex items-center justify-center rounded-full bg-surface-2 text-xs font-semibold text-foreground-2 ring-2 ring-card" style={{ width: size, height: size }}>
          +{rest}
        </span>
      )}
    </span>
  );
}

/* ---------- Оценка звёздами: показ, а с onChange и выбор ---------- */
export function Rating({ value, onChange, max = 5, className }: { value: number; onChange?: (value: number) => void; max?: number; className?: string }) {
  const t = useUiText();
  const star = (i: number) => <Star className={cn("size-5", i < Math.round(value) ? "fill-brand text-brand" : "text-border-strong")} />;
  if (!onChange)
    return (
      <span role="img" aria-label={`${t.rating}: ${value} / ${max}`} className={cn("inline-flex gap-0.5", className)}>
        {Array.from({ length: max }, (_, i) => (
          <React.Fragment key={i}>{star(i)}</React.Fragment>
        ))}
      </span>
    );
  return (
    <span role="group" aria-label={t.rating} className={cn("inline-flex", className)}>
      {Array.from({ length: max }, (_, i) => (
        <button key={i} type="button" aria-label={`${i + 1} / ${max}`} aria-pressed={value === i + 1} onClick={() => onChange(i + 1)} className="cursor-pointer rounded-xs p-0.5 hover:scale-110">
          {star(i)}
        </button>
      ))}
    </span>
  );
}
