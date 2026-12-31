"use client";

import * as React from "react";
import { Tabs as TabsP, Switch as SwitchP, Checkbox as CheckboxP, RadioGroup as RG, Progress as ProgressP } from "radix-ui";
import { Check, Loader2 } from "lucide-react";
import { cn, initials, titleFont } from "../lib/utils";

/* ---------- Badge ---------- */
const badgeTones = {
  neutral: "bg-surface-2 text-foreground",
  brand: "bg-brand-soft text-brand-soft-foreground",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  info: "bg-info-soft text-info",
  dark: "bg-primary text-primary-foreground",
  outline: "bg-surface-2 text-muted-foreground",
};
export type Tone = keyof typeof badgeTones;
export function Badge({ tone = "neutral", dot, className, children }: { tone?: Tone; dot?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex h-7 w-fit shrink-0 items-center gap-1.5 rounded-[9px] px-[11px] text-[14px] leading-5 font-semibold whitespace-nowrap", badgeTones[tone], className)}>
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

/* ---------- Card ---------- */
export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("min-w-0 overflow-hidden rounded-2xl bg-card", className)} {...props} />;
}
export function CardHeader({ title, description, action, className }: { title: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return (
    <div data-slot="card-header" className={cn("flex items-start justify-between gap-x-4 gap-y-2.5 max-sm:flex-wrap px-7 pt-6 pb-4 max-sm:px-5 max-sm:pt-5", className)}>
      <div className="min-w-0">
        <h3 className={cn("text-xl leading-7", titleFont(title))}>{title}</h3>
        {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
      </div>
      {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
    </div>
  );
}
export function CardBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-7 py-6 max-sm:px-5 max-sm:py-5 [[data-slot=card-header]+&]:pt-0", className)} {...props} />;
}
export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center justify-between gap-3 border-t border-border px-7 py-4 text-sm max-sm:px-5", className)} {...props} />;
}

/* ---------- Tabs ---------- */
export const Tabs = TabsP.Root;
export function TabsList({ className, ...props }: React.ComponentProps<typeof TabsP.List>) {
  return <TabsP.List className={cn("flex gap-2 max-sm:overflow-x-auto max-sm:[scrollbar-width:none] sm:flex-wrap", className)} {...props} />;
}
export function TabsTrigger({ className, count, children, ...props }: React.ComponentProps<typeof TabsP.Trigger> & { count?: React.ReactNode }) {
  return (
    <TabsP.Trigger
      className={cn(
        "flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-control px-[18px] text-sm font-semibold whitespace-nowrap transition-colors hover:bg-control-hover data-[state=active]:bg-primary data-[state=active]:text-primary-foreground [&_svg]:size-[18px]",
        className,
      )}
      {...props}
    >
      {children}
      {count !== undefined && <span className="font-medium opacity-60">{count}</span>}
    </TabsP.Trigger>
  );
}
/** Список разделов слева от формы (настройки): белая карточка с пунктами. На телефоне лента. */
export function SideTabsList({ className, ...props }: React.ComponentProps<typeof TabsP.List>) {
  return (
    <TabsP.List
      className={cn("flex h-fit gap-0.5 rounded-2xl bg-card p-2.5 max-lg:overflow-x-auto max-lg:[scrollbar-width:none] lg:w-60 lg:shrink-0 lg:flex-col", className)}
      {...props}
    />
  );
}
export function SideTabsTrigger({ className, icon, children, ...props }: React.ComponentProps<typeof TabsP.Trigger> & { icon?: React.ReactNode }) {
  return (
    <TabsP.Trigger
      className={cn(
        "flex h-11 cursor-pointer items-center gap-3 rounded-lg px-3.5 text-left text-sm font-medium whitespace-nowrap text-muted-foreground hover:text-foreground data-[state=active]:bg-surface data-[state=active]:font-semibold data-[state=active]:text-foreground [&_svg]:size-[18px] [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </TabsP.Trigger>
  );
}
export const TabsContent = TabsP.Content;

/* Сегментированный переключатель */
export function Segmented<T extends string>({ value, onChange, options, className }: { value: T; onChange: (v: T) => void; options: { value: T; label: React.ReactNode; icon?: React.ReactNode }[]; className?: string }) {
  return (
    <div className={cn("inline-flex w-fit gap-[3px] rounded-lg bg-control p-1", className)}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={cn(
            "flex h-9 cursor-pointer items-center justify-center gap-2 rounded-[12px] px-3.5 text-sm font-semibold whitespace-nowrap [&_svg]:size-[18px]",
            value === o.value && "bg-control-on text-control-on-foreground",
          )}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- Switch / Checkbox / Radio ---------- */
export function Switch({ className, ...props }: React.ComponentProps<typeof SwitchP.Root>) {
  return (
    <SwitchP.Root
      className={cn("relative inline-flex h-[30px] w-[50px] shrink-0 cursor-pointer items-center rounded-full bg-edge transition-colors data-[state=checked]:bg-brand disabled:opacity-50", className)}
      {...props}
    >
      <SwitchP.Thumb className="block size-[22px] translate-x-1 rounded-full bg-white transition-transform data-[state=checked]:translate-x-6" />
    </SwitchP.Root>
  );
}

export function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxP.Root>) {
  return (
    <CheckboxP.Root
      className={cn("flex size-[22px] shrink-0 cursor-pointer items-center justify-center rounded-[7px] border-2 border-edge data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className)}
      {...props}
    >
      <CheckboxP.Indicator>
        <Check className="size-3.5" strokeWidth={3} />
      </CheckboxP.Indicator>
    </CheckboxP.Root>
  );
}

export const RadioGroup = RG.Root;
export function RadioCard({ value, children, className, disabled }: { value: string; children: React.ReactNode; className?: string; disabled?: boolean }) {
  return (
    <RG.Item
      value={value}
      disabled={disabled}
      className={cn(
        "group/radio relative cursor-pointer rounded-xl border-2 border-transparent bg-field p-4 pr-12 text-left transition-colors data-[state=checked]:border-foreground data-[state=checked]:bg-card disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      <span aria-hidden className="absolute top-4 right-4 size-[22px] rounded-full border-2 border-edge group-data-[state=checked]/radio:border-[7px] group-data-[state=checked]/radio:border-primary" />
      {children}
    </RG.Item>
  );
}

/* ---------- Progress / Meter ---------- */
export function Progress({ value, className, tone }: { value: number; className?: string; tone?: "neutral" | "brand" | "warning" | "danger" | "success" }) {
  const t = tone ?? (value >= 95 ? "danger" : value >= 80 ? "brand" : "neutral");
  const bg = { neutral: "bg-foreground", brand: "bg-brand", warning: "bg-warning", danger: "bg-danger", success: "bg-success" }[t];
  return (
    <ProgressP.Root value={value} className={cn("relative h-2 w-full overflow-hidden rounded-full bg-surface-2", className)}>
      <ProgressP.Indicator className={cn("h-full rounded-full transition-all", bg)} style={{ width: `${Math.min(100, value)}%` }} />
    </ProgressP.Root>
  );
}

/* ---------- Avatar ---------- */
const avatarColors = ["#5a43d0", "#b34000", "#0a7d57", "#0b6f86", "#8a34b0", "#17171a", "#c8193c", "#2456e6"];
export function Avatar({ name, src, size = 32, square, color, single, className }: { name: string; src?: string; size?: number; square?: boolean; color?: string; /** одна буква вместо двух */ single?: boolean; className?: string }) {
  const bg = color ?? avatarColors[name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % avatarColors.length];
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center overflow-hidden font-bold", square ? "rounded-[30%]" : "rounded-full", className)}
      style={{ width: size, height: size, background: src ? undefined : bg, color: "#fff", fontSize: Math.max(11, Math.round(size * (single ? 0.41 : 0.36))) }}
    >
      {src ? <img src={src} alt={name} className="size-full object-cover" /> : single ? initials(name).slice(0, 1) : initials(name)}
    </span>
  );
}

/* ---------- Kbd / Skeleton / Spinner / Separator ---------- */
export function Kbd({ children, className }: { children: React.ReactNode; className?: string }) {
  return <kbd className={cn("inline-flex h-5 min-w-5 items-center justify-center rounded-xs px-1 font-sans text-xs font-semibold text-muted-foreground", className)}>{children}</kbd>;
}
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-md bg-surface-2", className)} />;
}
export function Spinner({ className, label }: { className?: string; label?: string }) {
  return (
    <span role="status" aria-label={label} className="inline-flex w-fit text-brand">
      <Loader2 className={cn("size-5 animate-spin", className)} />
    </span>
  );
}
export function Separator({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-border", className)} />;
}

/* ---------- Status dot ---------- */
export function StatusDot({ status, className }: { status: "online" | "offline" | "degraded" | "pending"; className?: string }) {
  const c = { online: "bg-success", offline: "bg-danger", degraded: "bg-warning", pending: "bg-muted-foreground" }[status];
  return (
    <span className={cn("relative inline-flex size-2", className)}>
      {status === "online" && <span className={cn("absolute inset-0 animate-ping rounded-full opacity-60", c)} />}
      <span className={cn("relative size-2 rounded-full", c)} />
    </span>
  );
}

/** Состояние словом: зелёная черта «На связи», серая точка «Не в сети». */
export function LiveStatus({ on, tone, className, children }: { on?: boolean; tone?: "success" | "warning" | "danger"; className?: string; children: React.ReactNode }) {
  const c = tone ?? (on ? "success" : undefined);
  return (
    <span className={cn("inline-flex w-fit items-center gap-[9px] text-sm font-semibold whitespace-nowrap", c ? { success: "text-success", warning: "text-warning", danger: "text-danger" }[c] : "text-muted-foreground", className)}>
      <span aria-hidden className={cn("h-[5px] rounded-full bg-current", c === "success" ? "w-[22px]" : "w-[5px]")} />
      {children}
    </span>
  );
}
