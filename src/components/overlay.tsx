"use client";

import * as React from "react";
import { Dialog as D, AlertDialog as AD } from "radix-ui";
import { X } from "lucide-react";
import { cn, titleFont } from "../lib/utils";
import { Button } from "./button";
import { useUiText } from "./locale";

/* ---------- Dialog (модальное окно) ---------- */

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;

export function DialogContent({
  className,
  children,
  size = "md",
  hideClose,
  ...props
}: React.ComponentProps<typeof D.Content> & { size?: "sm" | "md" | "lg" | "xl"; hideClose?: boolean }) {
  const t = useUiText();
  const w = { sm: "max-w-md", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" }[size];
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-overlay data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
      <D.Content
        className={cn(
          "fixed top-1/2 left-1/2 z-50 flex max-h-[90vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-card shadow-modal outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
          w,
          className,
        )}
        {...props}
      >
        {children}
        {!hideClose && (
          <D.Close className="absolute top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-md hover:bg-surface-2" aria-label={t.close}>
            <X className="size-5" />
          </D.Close>
        )}
      </D.Content>
    </D.Portal>
  );
}

export function DialogHeader({ title, description, icon }: { title: React.ReactNode; description?: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="flex gap-3 px-7 pt-6 pb-4 pr-16 max-sm:pl-5">
      {icon && <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-soft-foreground">{icon}</div>}
      <div className="grid gap-1">
        <D.Title className={cn("text-[22px] leading-7", titleFont(title))}>{title}</D.Title>
        {description ? (
          <D.Description className="text-sm text-muted-foreground">{description}</D.Description>
        ) : (
          <D.Description className="sr-only">{String(title)}</D.Description>
        )}
      </div>
    </div>
  );
}

export function DialogBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("min-h-0 flex-1 content-start overflow-y-auto px-7 pb-6 max-sm:px-5", className)} {...props} />;
}

export function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-wrap items-center justify-end gap-2.5 px-7 pb-6 max-sm:px-5", className)} {...props} />;
}

/* ---------- Sheet (боковая панель) ---------- */

export const Sheet = D.Root;
export const SheetTrigger = D.Trigger;
export const SheetClose = D.Close;

export function SheetContent({
  className,
  children,
  side = "right",
  size = "md",
  ...props
}: React.ComponentProps<typeof D.Content> & { side?: "right" | "left" | "bottom"; size?: "sm" | "md" | "lg" | "xl" }) {
  const t = useUiText();
  const w = { sm: "sm:max-w-[420px]", md: "sm:max-w-[520px]", lg: "sm:max-w-[640px]", xl: "sm:max-w-[860px]" }[size];
  const pos =
    side === "right"
      ? cn("inset-y-0 right-0 h-full w-full rounded-l-[32px] max-sm:rounded-none", w, "data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right")
      : side === "left"
        ? cn("inset-y-0 left-0 h-full w-[304px] rounded-r-[32px]", "data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left")
        : "inset-x-0 bottom-0 max-h-[85vh] rounded-t-[28px] data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom";
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-overlay data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
      <D.Content
        className={cn(
          "fixed z-50 flex flex-col gap-3.5 overflow-hidden bg-background p-5 max-sm:p-3 outline-none data-[state=open]:animate-in data-[state=open]:duration-300 data-[state=closed]:animate-out data-[state=closed]:duration-200",
          pos,
          className,
        )}
        {...props}
      >
        {children}
        <D.Close className="absolute top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-md hover:bg-surface-2" aria-label={t.close}>
          <X className="size-5" />
        </D.Close>
      </D.Content>
    </D.Portal>
  );
}

export function SheetHeader({ title, description, children }: { title: React.ReactNode; description?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="pr-12 pl-2">
      <D.Title className={cn("text-2xl leading-8", titleFont(title))}>{title}</D.Title>
      {description ? (
        <D.Description className="mt-0.5 text-sm text-muted-foreground">{description}</D.Description>
      ) : (
        <D.Description className="sr-only">{String(title)}</D.Description>
      )}
      {children}
    </div>
  );
}

/** Содержимое лежит на белой карточке. plain: внутри уже есть свои карточки, фон не нужен. */
export function SheetBody({ className, plain, children, ...props }: React.HTMLAttributes<HTMLDivElement> & { plain?: boolean }) {
  return (
    <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto scrollbar-thin" {...props}>
      <div className={cn("content-start", plain ? "grid grid-cols-[minmax(0,1fr)] gap-3.5" : "min-h-0 rounded-2xl bg-card px-6 py-5", className)}>{children}</div>
    </div>
  );
}

/** Белая карточка внутри панели (SheetBody plain): заголовок, пояснение, действие справа и содержимое. */
export function SheetCard({ title, description, action, className, children }: { title?: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; className?: string; children?: React.ReactNode }) {
  return (
    <section className="min-w-0 rounded-2xl bg-card px-6 py-5 max-sm:px-5">
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3 sm:flex-nowrap">
          <div className="min-w-0">
            {title && <h3 className={cn("text-lg leading-7", titleFont(title))}>{title}</h3>}
            {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={cn("grid grid-cols-[minmax(0,1fr)] content-start gap-4", className)}>{children}</div>
    </section>
  );
}

export function SheetFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-wrap items-center justify-end gap-2.5 px-1 pt-1", className)} {...props} />;
}

/* ---------- Confirm (подтверждение опасного действия) ---------- */

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  danger,
  typeToConfirm,
  onConfirm,
  children,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title: string;
  description?: React.ReactNode;
  confirmLabel?: string;
  danger?: boolean;
  typeToConfirm?: string;
  onConfirm: () => void;
  children?: React.ReactNode;
}) {
  const t = useUiText();
  const [typed, setTyped] = React.useState("");
  React.useEffect(() => {
    if (!open) setTyped("");
  }, [open]);
  const blocked = typeToConfirm ? typed !== typeToConfirm : false;
  return (
    <AD.Root open={open} onOpenChange={onOpenChange}>
      <AD.Portal>
        <AD.Overlay className="fixed inset-0 z-50 bg-overlay data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <AD.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-[520px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-card shadow-modal data-[state=open]:animate-in data-[state=open]:zoom-in-95">
          <div className="grid gap-2 px-7 pt-6 pb-6 max-sm:px-5">
            <AD.Title className={cn("text-2xl leading-8", titleFont(title))}>{title}</AD.Title>
            {description && <AD.Description className="text-sm text-muted-foreground">{description}</AD.Description>}
            {children}
            {typeToConfirm && (
              <div className="mt-2 grid gap-1.5">
                <p className="text-sm">
                  Введите <span className="rounded-xs bg-surface-2 px-1 font-mono font-semibold">{typeToConfirm}</span> для подтверждения
                </p>
                <input
                  autoFocus
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  className="h-[54px] rounded-lg border-2 border-transparent bg-field px-3.5 text-base outline-none focus:border-foreground focus:bg-card"
                />
              </div>
            )}
          </div>
          <div className="flex justify-end gap-2.5 px-7 pb-6 max-sm:px-5">
            <AD.Cancel asChild>
              <Button variant="outline">{t.cancel}</Button>
            </AD.Cancel>
            <AD.Action asChild>
              <Button variant={danger ? "danger" : "primary"} disabled={blocked} onClick={onConfirm}>
                {confirmLabel ?? t.confirm}
              </Button>
            </AD.Action>
          </div>
        </AD.Content>
      </AD.Portal>
    </AD.Root>
  );
}
