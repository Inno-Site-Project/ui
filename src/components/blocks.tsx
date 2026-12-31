"use client";

import * as React from "react";
import { Link } from "./link";
import { Check, Copy, Lock, Sparkles } from "lucide-react";
import { cn, titleFont } from "../lib/utils";
import { Button } from "./button";
import { useUiText } from "./locale";
import { Avatar } from "./misc";
import { Art, Town, type ArtKind } from "./pattern";
import { Breadcrumbs } from "./navigation";
import { useToast } from "./toast";

/* Заголовок страницы консоли */
export function PageHeader({
  title,
  description,
  actions,
  breadcrumbs,
  badge,
  tabs,
}: {
  title: React.ReactNode;
  /** Короткое пояснение в той же строке, что и заголовок. */
  description?: React.ReactNode;
  actions?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  badge?: React.ReactNode;
  /** Вкладки раздела (TabsList или Segmented) рядом с заголовком. */
  tabs?: React.ReactNode;
}) {
  return (
    <div className="mb-3.5">
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-2" />}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:min-h-12">
        <h1 className={cn("pl-1 text-2xl leading-8 sm:text-[26px]", titleFont(title))}>{title}</h1>
        {badge}
        {tabs && <div className="min-w-0 max-sm:order-last max-sm:w-full">{tabs}</div>}
        {description && <p className="min-w-0 flex-1 text-sm text-muted-foreground max-sm:order-last max-sm:w-full max-sm:flex-none max-sm:pl-1 sm:basis-40">{description}</p>}
        {actions && <div className="ml-auto flex flex-wrap items-center gap-2 max-sm:ml-0 max-sm:w-full max-sm:[&>*]:grow">{actions}</div>}
      </div>
    </div>
  );
}

/* Пустое состояние */
export function EmptyState({
  icon,
  art = "empty",
  title,
  description,
  action,
  className,
}: {
  /** Значок вместо рисунка: для маленьких пустых мест внутри карточек. */
  icon?: React.ReactNode;
  art?: ArtKind;
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center rounded-2xl bg-card px-7 pt-11 pb-12 text-center", className)}>
      {icon ? <div className="mb-3 flex size-14 items-center justify-center rounded-[17px] bg-brand-soft text-brand-soft-foreground [&_svg]:size-6">{icon}</div> : <Art kind={art} className="mb-2" />}
      <h3 className={cn("text-xl leading-7", titleFont(title))}>{title}</h3>
      {description && <p className="mt-1.5 max-w-[460px] text-base text-muted-foreground">{description}</p>}
      {action && <div className="mt-5 flex flex-wrap justify-center gap-2.5">{action}</div>}
    </div>
  );
}

/* Оранжевая обложка с городком в углу: главный призыв страницы */
export function Cover({ title, description, children, className }: { title?: React.ReactNode; description?: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <section className={cn("@container relative overflow-hidden rounded-2xl bg-brand px-7 py-6 text-brand-foreground max-sm:px-5", className)}>
      {/* В узкой обложке городок не помещается рядом с кнопкой */}
      <Town tone="orange" className="absolute right-0 bottom-0 hidden @xs:block @xs:w-[132px] @md:w-[184px]" />
      {title && <h2 className={cn("relative text-[22px] leading-7 text-balance @xs:text-[24px] @xs:leading-8 @md:text-[30px] @md:leading-[37px]", titleFont(title))}>{title}</h2>}
      {description && <p className="relative mt-1 max-w-xl text-sm">{description}</p>}
      {children && <div className="relative mt-[18px] flex flex-wrap items-center gap-2.5">{children}</div>}
    </section>
  );
}

/* Плитка с буквой или значком: сайт, компания, раздел */
export function Tile({ name, icon, src, size = 44, color, className }: { name?: string; icon?: React.ReactNode; src?: string; size?: number; color?: string; className?: string }) {
  if (icon)
    return (
      <span className={cn("inline-flex shrink-0 items-center justify-center rounded-[30%] bg-brand-soft text-brand-soft-foreground [&_svg]:size-[46%]", className)} style={{ width: size, height: size }}>
        {icon}
      </span>
    );
  return <Avatar name={name ?? ""} src={src} size={size} square color={color} single className={className} />;
}

/* Название и подпись в одной строке списка */
export function Two({ title, sub, lead, className }: { title: React.ReactNode; sub?: React.ReactNode; lead?: React.ReactNode; className?: string }) {
  return (
    <span className={cn("flex min-w-0 items-center gap-3", className)}>
      {lead}
      <span className="min-w-0">
        <span className="block truncate text-base leading-[22px] font-semibold">{title}</span>
        {sub && <span className="block truncate text-[14px] leading-[19px] text-muted-foreground">{sub}</span>}
      </span>
    </span>
  );
}

/* Карточка метрики */
const InStrip = React.createContext(false);
/** Полоса показателей: несколько StatCard в одной белой карточке. */
export function StatStrip({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <InStrip.Provider value={true}>
      <div className={cn("grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none", className)}>{children}</div>
    </InStrip.Provider>
  );
}

export function StatCard({
  label,
  value,
  delta,
  hint,
  icon,
  spark,
}: {
  label: string;
  value: React.ReactNode;
  delta?: { value: string; up?: boolean };
  hint?: string;
  icon?: React.ReactNode;
  spark?: number[];
}) {
  const strip = React.useContext(InStrip);
  return (
    <div className={cn("relative min-w-0 bg-card px-5 py-4 sm:px-7", !strip && "rounded-2xl")}>
      <div className="flex items-end justify-between gap-2">
        <div className="min-w-0">
          <div className="text-2xl leading-[30px] type-display tabular-nums">{value}</div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            {icon && <span className="[&_svg]:size-4">{icon}</span>}
            {label}
          </div>
          {(delta || hint) && (
            <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs">
              {delta && <span className={cn("font-semibold", delta.up ? "text-success" : "text-danger")}>{delta.up ? "▲" : "▼"} {delta.value}</span>}
              {hint && <span className="text-muted-foreground">{hint}</span>}
            </div>
          )}
        </div>
        {spark && <Sparkline data={spark} />}
      </div>
    </div>
  );
}

export function Sparkline({ data, w = 88, h = 32 }: { data: number[]; w?: number; h?: number }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / (max - min || 1)) * (h - 4) - 2}`).join(" ");
  return (
    <svg width={w} height={h} className="overflow-visible" aria-hidden>
      <polyline points={pts} fill="none" stroke="var(--brand)" strokeWidth={1.75} />
    </svg>
  );
}

/* Столбчатый график (простые данные дашборда) */
export function BarChart({ data, height = 160, labels }: { data: number[]; height?: number; labels?: string[] }) {
  const max = Math.max(...data, 1);
  return (
    <div>
      <div className="flex items-end gap-1.5" style={{ height }}>
        {data.map((v, i) => (
          <div key={i} className="group relative flex flex-1 flex-col justify-end" style={{ height: "100%" }}>
            <div className="w-full rounded-[8px] bg-brand transition-opacity group-hover:opacity-80" style={{ height: `${(v / max) * 100}%`, minHeight: 2 }} />
            <span className="pointer-events-none absolute -top-6 left-1/2 hidden -translate-x-1/2 rounded-xs bg-foreground px-2 py-1 text-xs font-semibold text-background group-hover:block">{v}</span>
          </div>
        ))}
      </div>
      {labels && (
        <div className="mt-2 flex gap-1.5 text-xs text-muted-foreground">
          {labels.map((l, i) => (
            <span key={i} className="flex-1 text-center">
              {l}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* Блок кода с копированием */
export function CodeBlock({ code, className }: { code: string; className?: string }) {
  const t = useUiText();
  const toast = useToast();
  return (
    <div className={cn("group relative overflow-hidden rounded-xl bg-[#17171a] text-[13px] text-[#f2f3f5]", className)}>
      <pre className="overflow-x-auto p-4 font-mono leading-relaxed">{code}</pre>
      <button
        className="absolute top-2 right-2 flex cursor-pointer items-center gap-1 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white rounded-[10px] opacity-0 transition-opacity group-hover:opacity-100 hover:bg-white/20"
        onClick={() => {
          navigator.clipboard?.writeText(code);
          toast({ title: t.copied });
        }}
      >
        <Copy className="size-3" /> {t.copy}
      </button>
    </div>
  );
}

export function CopyField({ value, mono = true }: { value: string; mono?: boolean }) {
  const t = useUiText();
  const toast = useToast();
  const [done, setDone] = React.useState(false);
  return (
    <div className="flex h-[54px] items-stretch overflow-hidden rounded-lg bg-field">
      <span className={cn("flex min-w-0 flex-1 items-center truncate px-4 text-sm", mono && "font-mono")}>{value}</span>
      <button
        aria-label={t.copy}
        className="flex cursor-pointer items-center gap-1 px-4 text-muted-foreground hover:text-foreground"
        onClick={() => {
          navigator.clipboard?.writeText(value);
          setDone(true);
          toast({ title: t.copied });
          setTimeout(() => setDone(false), 1500);
        }}
      >
        {done ? <Check className="size-[18px] text-success" /> : <Copy className="size-[18px]" />}
      </button>
    </div>
  );
}

/* Шаги мастера: полоска на каждый шаг, пройденные и текущий закрашены */
export function Stepper({ steps, current, className }: { steps: string[]; current: number; className?: string }) {
  return (
    <ol className={cn("flex w-full gap-2", className)}>
      {steps.map((s, i) => (
        <li key={s} aria-current={i === current ? "step" : undefined} className="min-w-0 flex-1">
          <span className={cn("block h-1.5 rounded-full", i <= current ? "bg-brand" : "bg-control")} />
          <span className={cn("mt-2 block truncate text-xs max-sm:hidden", i <= current ? "font-semibold" : "text-muted-foreground", i === current && "max-sm:block")}>{s}</span>
        </li>
      ))}
    </ol>
  );
}

/* Плашка «Доступно на тарифе …» (entitlements) */
export function PlanGate({ plan, feature, href }: { plan: string; feature: string; href?: string }) {
  return (
    <div className="flex min-h-[54px] flex-wrap items-center gap-3 rounded-xl bg-brand-soft py-2 pr-3 pl-5">
      <Lock className="size-[18px] text-brand-soft-foreground" />
      <p className="flex-1 text-sm">
        <span className="font-semibold">{feature}</span> доступно на тарифе <span className="font-semibold">{plan}</span>
      </p>
      {href && (
        <Button size="sm" asChild>
          <Link href={href}>
            <Sparkles /> Сменить тариф
          </Link>
        </Button>
      )}
    </div>
  );
}

export function Callout({ tone = "info", title, children, icon }: { tone?: "info" | "warning" | "danger" | "success" | "brand"; title?: string; children?: React.ReactNode; icon?: React.ReactNode }) {
  const t = {
    info: "bg-info-soft",
    warning: "bg-warning-soft",
    danger: "bg-danger-soft",
    success: "bg-success-soft",
    brand: "bg-brand-soft",
  }[tone];
  const ic = { info: "text-info", warning: "text-warning", danger: "text-danger", success: "text-success", brand: "text-brand-soft-foreground" }[tone];
  return (
    <div className={cn("flex gap-3 rounded-xl px-5 py-3.5 text-sm", t)}>
      {icon && <span className={cn("mt-px [&_svg]:size-5", ic)}>{icon}</span>}
      <div className="min-w-0">
        {title && <p className="font-bold">{title}</p>}
        {children && <div className={cn(title && "mt-0.5", "text-foreground/85")}>{children}</div>}
      </div>
    </div>
  );
}

export function StageBadge({ stage }: { stage: number }) {
  return <span className="ml-auto rounded-[7px] bg-surface-2 px-2 text-xs leading-5 text-muted-foreground">эт.{stage}</span>;
}

/* Список внутри карточки: строки с линиями между ними */
export function CardList({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("divide-y divide-border px-7 pb-3 max-sm:px-5 [[data-slot=card-header]+&]:-mt-2", className)} {...props} />;
}
export function CardRow({ href, onClick, className, children }: { href?: string; onClick?: () => void; className?: string; children: React.ReactNode }) {
  const cls = cn("flex min-h-[60px] w-full items-center gap-3.5 py-2.5 text-left text-base", (href || onClick) && "cursor-pointer hover:text-muted-foreground", className);
  if (href)
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  if (onClick)
    return (
      <button type="button" onClick={onClick} className={cls}>
        {children}
      </button>
    );
  return <div className={cls}>{children}</div>;
}
/** Серая ссылка в шапке карточки: «Все», «Журнал». */
export function CardLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-sm leading-7 font-semibold whitespace-nowrap text-muted-foreground hover:text-foreground">
      {children}
    </Link>
  );
}

/** Строка настройки: название с пояснением и действие справа. Несколько строк подряд делятся линией. */
export function SettingRow({ title, description, children, className }: { title: React.ReactNode; description?: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-h-16 items-center gap-4 border-border py-3 not-first:border-t", className)}>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{title}</span>
        {description && <span className="mt-0.5 block text-sm text-muted-foreground">{description}</span>}
      </span>
      {children}
    </div>
  );
}
