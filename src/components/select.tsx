"use client";

import * as React from "react";
import { Select as S } from "radix-ui";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";
import { useUiText } from "./locale";

/* ---------- Select (InnoMart UI) ----------
   Собственный выпадающий список вместо системного <select>.
   Принимает <option> как дети, поэтому заменяет <select> без переписывания разметки:
   <Select value={v} onChange={(e) => set(e.target.value)}><option value="a">А</option></Select>
   Группы: <optgroup label="Страницы">…</optgroup>.
   Так же можно передавать <SelectItem value="a">А</SelectItem>. */

const EMPTY = "__empty__";

type Opt = { value: string; label: React.ReactNode; text: string; disabled?: boolean; group?: string };

function textOf(node: React.ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function collect(children: React.ReactNode, out: Opt[] = [], group?: string): Opt[] {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement<{ children?: React.ReactNode; value?: string | number; disabled?: boolean; label?: string }>(child)) return;
    if (child.type === React.Fragment || child.type === "optgroup") {
      collect(child.props.children, out, child.type === "optgroup" ? child.props.label : group);
      return;
    }
    if (child.type === "option" || child.type === SelectItem) {
      const text = textOf(child.props.children);
      const value = child.props.value != null ? String(child.props.value) : text;
      out.push({ value, label: child.props.children, text, disabled: child.props.disabled, group });
    }
  });
  return out;
}

const enc = (v: string) => (v === "" ? EMPTY : v);
const dec = (v: string) => (v === EMPTY ? "" : v);

export const selectTriggerClass =
  "flex h-[54px] w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg border-2 border-transparent bg-field px-3.5 text-left text-base outline-none transition-colors focus-visible:border-foreground data-[state=open]:border-foreground data-[state=open]:bg-card disabled:cursor-not-allowed disabled:opacity-60 data-[placeholder]:text-muted-foreground [&>span]:truncate";

export const selectContentClass =
  "z-[70] max-h-[min(var(--radix-select-content-available-height),320px)] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[22px] bg-popover text-sm font-semibold text-foreground shadow-pop data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95";

export function SelectItem({ value, children, disabled }: { value: string; children: React.ReactNode; disabled?: boolean }) {
  return (
    <S.Item
      value={enc(value)}
      disabled={disabled}
      className="relative flex min-h-11 cursor-pointer items-center gap-2 rounded-md py-1.5 pr-10 pl-3 outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-surface data-[state=checked]:font-bold"
    >
      <S.ItemText>{children}</S.ItemText>
      <S.ItemIndicator className="absolute right-3 flex items-center">
        <Check className="size-4" />
      </S.ItemIndicator>
    </S.Item>
  );
}

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onChange?: (e: { target: { value: string }; currentTarget: { value: string } }) => void;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
  contentClassName?: string;
  "aria-label"?: string;
  children?: React.ReactNode;
}

export function Select({
  value,
  defaultValue,
  onChange,
  onValueChange,
  placeholder,
  disabled,
  name,
  id,
  className,
  contentClassName,
  children,
  ...rest
}: SelectProps) {
  const t = useUiText();
  const options = React.useMemo(() => collect(children), [children]);
  const first = options[0]?.value;
  const controlled = value !== undefined;
  const [inner, setInner] = React.useState<string | undefined>(defaultValue ?? first);
  const current = controlled ? value : inner;

  return (
    <S.Root
      value={current === undefined ? undefined : current === "" && !options.some((o) => o.value === "") ? "" : enc(current)}
      onValueChange={(raw) => {
        const v = dec(raw);
        if (!controlled) setInner(v);
        onValueChange?.(v);
        onChange?.({ target: { value: v }, currentTarget: { value: v } });
      }}
      disabled={disabled}
      name={name}
    >
      <S.Trigger id={id} aria-label={rest["aria-label"]} className={cn(selectTriggerClass, className)}>
        <S.Value placeholder={placeholder ?? t.choose} />
        <S.Icon asChild>
          <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
        </S.Icon>
      </S.Trigger>
      <S.Portal>
        <S.Content position="popper" sideOffset={6} className={cn(selectContentClass, contentClassName)}>
          <S.Viewport className="p-2">
            {options.map((o, i) => (
              <React.Fragment key={o.value}>
                {o.group && o.group !== options[i - 1]?.group && <div className="px-3 pt-3 pb-1 text-xs font-semibold text-muted-foreground">{o.group}</div>}
                <SelectItem value={o.value} disabled={o.disabled}>
                  {o.label}
                </SelectItem>
              </React.Fragment>
            ))}
          </S.Viewport>
        </S.Content>
      </S.Portal>
    </S.Root>
  );
}

/** Старое имя: теперь рисует собственный Select, системный <select> больше не используется. */
export const NativeSelect = Select;
