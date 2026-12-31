"use client";

import * as React from "react";
import { Link } from "./link";
import { ArrowRight, ChevronLeft, ChevronRight, Globe } from "lucide-react";
import { cn } from "../lib/utils";
import { useUiText } from "./locale";
import { Sheet, SheetBody, SheetContent, SheetHeader, SheetTrigger } from "./overlay";

/** Ссылка: внутренняя через next/link, внешняя в новой вкладке. */
export function SmartLink({ href, external, ...props }: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; external?: boolean }) {
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
  return <Link href={href} {...props} />;
}

/** Текстовая ссылка со стрелкой: «Все новости →». */
export function ArrowLink({ className, children, ...props }: React.ComponentProps<typeof SmartLink>) {
  return (
    <SmartLink className={cn("group inline-flex w-fit shrink-0 items-center gap-1.5 text-[15px] font-semibold text-brand-soft-foreground", className)} {...props}>
      {children}
      <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
    </SmartLink>
  );
}

export type Crumb = { label: React.ReactNode; href?: string };
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const t = useUiText();
  return (
    <nav className={cn("flex flex-wrap items-center gap-1 text-sm text-muted-foreground", className)} aria-label={t.breadcrumbs}>
      {items.map((b, i) => (
        <React.Fragment key={i}>
          {i > 0 && <ChevronRight className="size-3.5" />}
          {b.href ? (
            <Link href={b.href} className="hover:text-foreground">
              {b.label}
            </Link>
          ) : (
            <span className="text-foreground" aria-current={i === items.length - 1 ? "page" : undefined}>
              {b.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

/** Номера страниц: 1 … 4 5 6 … 20. */
export function pageRange(page: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const from = Math.max(2, Math.min(page - 1, total - 4));
  const to = Math.min(total - 1, Math.max(page + 1, 5));
  const out: (number | "gap")[] = [1];
  if (from > 2) out.push("gap");
  for (let p = from; p <= to; p++) out.push(p);
  if (to < total - 1) out.push("gap");
  out.push(total);
  return out;
}

/** Передайте onPage (кнопки) или hrefFor (ссылки, для страниц сайта и поисковиков). */
export function Pagination({ page, total, onPage, hrefFor, className }: { page: number; total: number; onPage?: (page: number) => void; hrefFor?: (page: number) => string; className?: string }) {
  const t = useUiText();
  if (total <= 1) return null;
  const cell = (p: number, content: React.ReactNode, opts: { label?: string; active?: boolean; off?: boolean } = {}) => {
    const cls = cn(
      "flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-md px-2 text-sm font-semibold text-foreground-2 tabular-nums outline-none hover:bg-surface-2 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg]:size-4",
      opts.active && "bg-primary text-primary-foreground hover:bg-primary",
      opts.off && "pointer-events-none opacity-40",
    );
    const common = { className: cls, "aria-label": opts.label, "aria-current": opts.active ? ("page" as const) : undefined };
    if (opts.off) return <span aria-hidden className={cls}>{content}</span>;
    return hrefFor ? (
      <Link href={hrefFor(p)} onClick={() => onPage?.(p)} {...common}>
        {content}
      </Link>
    ) : (
      <button type="button" onClick={() => onPage?.(p)} {...common}>
        {content}
      </button>
    );
  };
  return (
    <nav aria-label={t.pages} className={cn("flex flex-wrap items-center gap-1", className)}>
      {cell(page - 1, <ChevronLeft />, { label: t.prevPage, off: page <= 1 })}
      {pageRange(page, total).map((p, i) =>
        p === "gap" ? (
          <span key={`gap-${i}`} className="flex h-9 w-6 items-center justify-center text-muted-foreground">
            …
          </span>
        ) : (
          <React.Fragment key={p}>{cell(p, p, { active: p === page })}</React.Fragment>
        ),
      )}
      {cell(page + 1, <ChevronRight />, { label: t.nextPage, off: page >= total })}
    </nav>
  );
}

/* ---------- Переключатель языка ---------- */
export type Language = { code: string; name: string; icon?: React.ReactNode };

export function LanguageSwitcher({ languages, current, onSelect, className }: { languages: Language[]; current: string; onSelect: (code: string) => void; className?: string }) {
  const t = useUiText();
  const [open, setOpen] = React.useState(false);
  const active = languages.find((l) => l.code === current);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={`${t.language}: ${active?.name ?? current}`}
        className={cn("inline-flex h-9 cursor-pointer items-center gap-2 rounded-md px-2.5 text-sm font-semibold hover:bg-surface-2", className)}
      >
        <Globe className="size-4" />
        {current}
      </SheetTrigger>
      <SheetContent size="sm">
        <SheetHeader title={t.chooseLanguage} />
        <SheetBody className="grid gap-2">
          {languages.map((l) => (
            <button
              key={l.code}
              type="button"
              aria-current={l.code === current ? "true" : undefined}
              onClick={() => {
                setOpen(false);
                if (l.code !== current) onSelect(l.code);
              }}
              className={cn(
                "group flex w-full cursor-pointer items-center gap-3 rounded-xl border-2 border-transparent bg-surface px-4 py-3.5 text-left text-base hover:bg-surface-2",
                l.code === current && "border-foreground bg-card font-bold",
              )}
            >
              {l.icon}
              <span className="flex-1">{l.name}</span>
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </button>
          ))}
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}
