"use client";

import * as React from "react";
import { Popover as P } from "radix-ui";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "../lib/utils";
import { useUiText } from "./locale";
import { selectContentClass, selectTriggerClass } from "./select";
import { useControlled } from "./use-controlled";

/* ---------- Списки с поиском ----------
   Combobox — один вариант, MultiSelect — несколько, TagsInput — свои метки. */

export type ComboOption = { value: string; label: string; hint?: string; icon?: React.ReactNode; disabled?: boolean };

function OptionList({ options, selected, onPick, multiple }: { options: ComboOption[]; selected: string[]; onPick: (value: string) => void; multiple?: boolean }) {
  const t = useUiText();
  const id = React.useId();
  const [query, setQuery] = React.useState("");
  const q = query.trim().toLowerCase();
  const found = q ? options.filter((o) => `${o.label} ${o.hint ?? ""}`.toLowerCase().includes(q)) : options;
  const [active, setActive] = React.useState(() => Math.max(0, options.findIndex((o) => o.value === selected[0])));
  const index = Math.min(active, found.length - 1);
  React.useEffect(() => {
    document.getElementById(`${id}-${index}`)?.scrollIntoView({ block: "nearest" });
  }, [id, index]);
  const move = (dir: 1 | -1) => {
    for (let step = 1; step <= found.length; step++) {
      const next = (index + dir * step + found.length * step) % found.length;
      if (!found[next].disabled) return setActive(next);
    }
  };
  return (
    <>
      <div className="flex items-center gap-2 border-b border-border px-4">
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <input
          autoFocus
          role="combobox"
          aria-expanded
          aria-controls={id}
          aria-activedescendant={index >= 0 ? `${id}-${index}` : undefined}
          aria-label={t.search}
          value={query}
          placeholder={t.search}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              move(e.key === "ArrowDown" ? 1 : -1);
            } else if (e.key === "Enter") {
              e.preventDefault();
              const o = found[index];
              if (o && !o.disabled) onPick(o.value);
            }
          }}
          className="h-12 min-w-0 flex-1 bg-transparent text-base font-medium outline-none placeholder:text-muted-foreground"
        />
      </div>
      <div id={id} role="listbox" aria-multiselectable={multiple} className="max-h-64 overflow-y-auto p-2 scrollbar-thin">
        {found.map((o, i) => {
          const on = selected.includes(o.value);
          return (
            <div
              key={o.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={on}
              aria-disabled={o.disabled}
              onMouseMove={() => i !== index && setActive(i)}
              onClick={() => !o.disabled && onPick(o.value)}
              className={cn(
                "flex min-h-9 cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 select-none [&_svg]:size-4",
                i === index && "bg-surface-2",
                on && "font-semibold",
                o.disabled && "cursor-not-allowed opacity-50",
              )}
            >
              {o.icon}
              <span className="min-w-0 flex-1 truncate">{o.label}</span>
              {o.hint && <span className="shrink-0 text-xs font-normal text-muted-foreground">{o.hint}</span>}
              {on && <Check className="shrink-0" />}
            </div>
          );
        })}
        {!found.length && <p className="px-2.5 py-6 text-center text-[13px] text-muted-foreground">{t.nothingFound}</p>}
      </div>
    </>
  );
}

function ListPopover({ open, onOpenChange, trigger, children }: { open: boolean; onOpenChange: (v: boolean) => void; trigger: React.ReactNode; children: React.ReactNode }) {
  return (
    // modal: иначе список не прокручивается внутри модального окна
    <P.Root open={open} onOpenChange={onOpenChange} modal>
      {trigger}
      <P.Portal>
        <P.Content align="start" sideOffset={6} className={cn(selectContentClass, "max-h-none w-[var(--radix-popover-trigger-width)] min-w-56 outline-none")}>
          {children}
        </P.Content>
      </P.Portal>
    </P.Root>
  );
}

export function Combobox({
  options,
  value,
  defaultValue = "",
  onChange,
  placeholder,
  disabled,
  name,
  id,
  className,
  "aria-label": label,
}: {
  options: ComboOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
  "aria-label"?: string;
}) {
  const t = useUiText();
  const [current, set] = useControlled(value, defaultValue, onChange);
  const [open, setOpen] = React.useState(false);
  const picked = options.find((o) => o.value === current);
  return (
    <>
      <ListPopover
        open={open}
        onOpenChange={setOpen}
        trigger={
          <P.Trigger type="button" id={id} disabled={disabled} aria-label={label} className={cn(selectTriggerClass, className)}>
            <span className={cn("flex min-w-0 items-center gap-2 [&_svg]:size-4", !picked && "text-muted-foreground")}>
              {picked?.icon}
              <span className="truncate">{picked?.label ?? placeholder ?? t.choose}</span>
            </span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
          </P.Trigger>
        }
      >
        <OptionList
          options={options}
          selected={[current]}
          onPick={(v) => {
            set(v);
            setOpen(false);
          }}
        />
      </ListPopover>
      {name && <input type="hidden" name={name} value={current} />}
    </>
  );
}

function Chip({ children, onRemove, label, disabled }: { children: React.ReactNode; onRemove: () => void; label: string; disabled?: boolean }) {
  return (
    <span className="inline-flex h-7 max-w-full items-center gap-1 rounded-[9px] bg-surface-2 pr-1 pl-2.5 text-[13px] font-medium">
      <span className="truncate">{children}</span>
      <button
        type="button"
        disabled={disabled}
        aria-label={label}
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-xs text-muted-foreground hover:bg-border-strong hover:text-foreground"
      >
        <X className="size-3" />
      </button>
    </span>
  );
}

const boxClass = "flex min-h-[54px] w-full flex-wrap items-center gap-1.5 rounded-lg border-2 border-transparent bg-field px-2 py-1.5 text-base transition-colors";

export function MultiSelect({
  options,
  value,
  defaultValue = [],
  onChange,
  placeholder,
  disabled,
  className,
  "aria-label": label,
}: {
  options: ComboOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}) {
  const t = useUiText();
  const [current, set] = useControlled(value, defaultValue, onChange);
  const [open, setOpen] = React.useState(false);
  const toggle = (v: string) => set(current.includes(v) ? current.filter((x) => x !== v) : [...current, v]);
  return (
    <ListPopover
      open={open}
      onOpenChange={setOpen}
      trigger={
        <P.Anchor asChild>
          <div className={cn(boxClass, "relative pr-9 focus-within:border-foreground focus-within:bg-card", disabled && "opacity-60", className)}>
            {/* Кнопка лежит под метками: у меток свои кнопки «убрать» */}
            <P.Trigger type="button" disabled={disabled} aria-label={label ?? placeholder ?? t.choose} className="absolute inset-0 cursor-pointer outline-none disabled:cursor-not-allowed" />
            {current.map((v) => (
              <span key={v} className="relative max-w-full">
                <Chip label={`${t.remove}: ${options.find((o) => o.value === v)?.label ?? v}`} disabled={disabled} onRemove={() => toggle(v)}>
                  {options.find((o) => o.value === v)?.label ?? v}
                </Chip>
              </span>
            ))}
            {!current.length && <span className="pointer-events-none px-2 text-muted-foreground">{placeholder ?? t.choose}</span>}
            <ChevronDown className="pointer-events-none absolute top-4 right-3.5 size-4 text-muted-foreground" />
          </div>
        </P.Anchor>
      }
    >
      <OptionList options={options} selected={current} onPick={toggle} multiple />
    </ListPopover>
  );
}

export function TagsInput({
  value,
  defaultValue = [],
  onChange,
  placeholder,
  max,
  disabled,
  id,
  className,
}: {
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  max?: number;
  disabled?: boolean;
  id?: string;
  className?: string;
}) {
  const t = useUiText();
  const [current, set] = useControlled(value, defaultValue, onChange);
  const [draft, setDraft] = React.useState("");
  const add = (raw: string) => {
    const next = [...new Set([...current, ...raw.split(",").map((s) => s.trim()).filter(Boolean)])].slice(0, max);
    if (next.length !== current.length) set(next);
    setDraft("");
  };
  const full = max !== undefined && current.length >= max;
  return (
    <div className={cn(boxClass, "focus-within:border-foreground focus-within:bg-card", disabled && "opacity-60", className)}>
      {current.map((tag) => (
        <Chip key={tag} label={`${t.remove}: ${tag}`} disabled={disabled} onRemove={() => set(current.filter((x) => x !== tag))}>
          {tag}
        </Chip>
      ))}
      <input
        id={id}
        value={draft}
        disabled={disabled || full}
        placeholder={full ? "" : (placeholder ?? t.addTag)}
        onChange={(e) => (e.target.value.includes(",") ? add(e.target.value) : setDraft(e.target.value))}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            add(draft);
          } else if (e.key === "Backspace" && !draft && current.length) set(current.slice(0, -1));
        }}
        onBlur={() => draft.trim() && add(draft)}
        className="h-7 min-w-24 flex-1 bg-transparent px-2 outline-none placeholder:text-muted-foreground"
      />
    </div>
  );
}
