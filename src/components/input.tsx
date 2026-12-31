"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useUiText } from "./locale";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-[54px] w-full min-w-0 rounded-lg border-2 border-transparent bg-field px-3.5 text-base outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground focus:bg-card focus:outline-none aria-invalid:border-danger disabled:opacity-60",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-[110px] w-full rounded-lg border-2 border-transparent bg-field px-3.5 py-[11px] text-base outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground focus:bg-card focus:outline-none aria-invalid:border-danger disabled:opacity-60",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

export { Select, NativeSelect, SelectItem } from "./select";

export function InputGroup({
  prefix,
  suffix,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { prefix?: React.ReactNode; suffix?: React.ReactNode }) {
  return (
    <div className={cn("flex h-[54px] w-full items-stretch overflow-hidden rounded-lg border-2 border-transparent bg-field transition-colors focus-within:border-foreground focus-within:bg-card", className)}>
      {prefix && <span className="flex items-center pl-3.5 text-base text-muted-foreground">{prefix}</span>}
      <input className="min-w-0 flex-1 bg-transparent px-3.5 text-base outline-none" {...props} />
      {suffix && <span className="flex items-center pr-3.5 text-base text-muted-foreground">{suffix}</span>}
    </div>
  );
}

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("text-[15px] leading-[22px] font-semibold", className)} {...props} />;
}

export function Field({
  label,
  hint,
  error,
  children,
  className,
  optional,
}: {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  optional?: boolean;
}) {
  const t = useUiText();
  // Подпись связана с полем: нажатие на неё ставит курсор, экранный диктор её читает.
  const auto = React.useId();
  const input = React.isValidElement<{ id?: string }>(children) && (children.type === Input || children.type === Textarea || children.type === InputGroup) ? children : null;
  const id = input ? (input.props.id ?? auto) : undefined;
  return (
    <div className={cn("grid content-start gap-[7px]", className)}>
      {label && (
        <Label htmlFor={id}>
          {label}
          {optional && <span className="ml-1 font-medium text-muted-foreground">{t.optional}</span>}
        </Label>
      )}
      {input ? React.cloneElement(input, { id }) : children}
      {error ? <p className="text-sm text-danger">{error}</p> : hint ? <p className="text-sm text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
