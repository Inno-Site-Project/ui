"use client";

import * as React from "react";
import { RadioGroup as RG, Slider as S, Toggle as T } from "radix-ui";
import { Eye, EyeOff, Minus, Plus, Search, UploadCloud, X } from "lucide-react";
import { cn } from "../lib/utils";
import { Input } from "./input";
import { useUiText } from "./locale";
import { Checkbox } from "./misc";
import { useControlled } from "./use-controlled";

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

/* ---------- Флажок и переключатель с подписью ---------- */
export function CheckboxField({ label, description, className, ...props }: React.ComponentProps<typeof Checkbox> & { label: React.ReactNode; description?: React.ReactNode }) {
  return (
    <label className={cn("flex w-fit cursor-pointer items-start gap-2.5 text-sm", props.disabled && "cursor-not-allowed opacity-60", className)}>
      <Checkbox className="mt-px" {...props} />
      <span>
        {label}
        {description && <span className="mt-0.5 block text-sm text-muted-foreground">{description}</span>}
      </span>
    </label>
  );
}

/** Обычный вариант выбора внутри RadioGroup (для карточек есть RadioCard). */
export function RadioItem({ value, children, description, disabled, className }: { value: string; children: React.ReactNode; description?: React.ReactNode; disabled?: boolean; className?: string }) {
  return (
    <label className={cn("flex w-fit cursor-pointer items-start gap-2.5 text-sm", disabled && "cursor-not-allowed opacity-60", className)}>
      <RG.Item
        value={value}
        disabled={disabled}
        className="mt-px flex size-[22px] shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-edge outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=checked]:border-[7px] data-[state=checked]:border-primary"
       />
      <span>
        {children}
        {description && <span className="mt-0.5 block text-sm text-muted-foreground">{description}</span>}
      </span>
    </label>
  );
}

/* ---------- Кнопка-переключатель (нажата / не нажата) ---------- */
export function Toggle({ className, ...props }: React.ComponentProps<typeof T.Root>) {
  return (
    <T.Root
      className={cn(
        "inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-md px-2.5 text-sm font-semibold text-foreground-2 outline-none transition-colors hover:bg-surface-2 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground [&_svg]:size-5",
        className,
      )}
      {...props}
    />
  );
}

/* ---------- Ползунок ---------- */
export function Slider({ className, "aria-label": label, ...props }: React.ComponentProps<typeof S.Root>) {
  const count = (props.value ?? props.defaultValue ?? [0]).length;
  return (
    <S.Root className={cn("relative flex h-5 w-full touch-none items-center select-none data-[disabled]:opacity-50", className)} {...props}>
      <S.Track className="relative h-2 grow overflow-hidden rounded-full bg-surface-2">
        <S.Range className="absolute h-full bg-foreground" />
      </S.Track>
      {Array.from({ length: count }, (_, i) => (
        <S.Thumb key={i} aria-label={label} className="block size-[22px] cursor-grab rounded-full border-[7px] border-primary bg-card outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring active:cursor-grabbing" />
      ))}
    </S.Root>
  );
}

/* ---------- Число с кнопками − и + ---------- */
export function NumberInput({
  value,
  defaultValue,
  onChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  disabled,
  className,
  ...props
}: Omit<InputProps, "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> & {
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  const t = useUiText();
  const [current, set] = useControlled<number | null>(value, defaultValue ?? null, onChange);
  // Черновик, пока поле в фокусе: «-», «1.» и пустая строка ещё не число.
  const [draft, setDraft] = React.useState<string | null>(null);
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const decimals = (String(step).split(".")[1] ?? "").length;
  const bump = (dir: 1 | -1) => {
    setDraft(null);
    const base = current ?? (Number.isFinite(min) ? min - dir * step : 0);
    set(clamp(Number((base + dir * step).toFixed(Math.max(decimals, (String(base).split(".")[1] ?? "").length)))));
  };
  const btn = "flex w-10 shrink-0 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground disabled:pointer-events-none disabled:opacity-40";
  return (
    <div className={cn("flex h-[54px] w-40 items-stretch overflow-hidden rounded-lg border-2 border-transparent bg-field transition-colors focus-within:border-foreground focus-within:bg-card", disabled && "opacity-60", className)}>
      <button type="button" tabIndex={-1} aria-label={t.decrease} disabled={disabled || (current !== null && current <= min)} onClick={() => bump(-1)} className={btn}>
        <Minus className="size-4" />
      </button>
      <input
        {...props}
        inputMode={decimals ? "decimal" : "numeric"}
        role="spinbutton"
        aria-valuenow={current ?? undefined}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        disabled={disabled}
        value={draft ?? (current === null ? "" : String(current))}
        onChange={(e) => {
          const raw = e.target.value.replace(",", ".").replace(/[^\d.-]/g, "");
          setDraft(raw);
          if (raw === "") set(null);
          else if (Number.isFinite(Number(raw)) && Number(raw) >= min && Number(raw) <= max) set(Number(raw));
        }}
        onBlur={(e) => {
          if (draft && Number.isFinite(Number(draft)) && Number(draft) !== current) set(clamp(Number(draft)));
          setDraft(null);
          props.onBlur?.(e);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            bump(e.key === "ArrowUp" ? 1 : -1);
          }
          props.onKeyDown?.(e);
        }}
        className="w-full min-w-0 flex-1 bg-transparent text-center text-base tabular-nums outline-none"
      />
      <button type="button" tabIndex={-1} aria-label={t.increase} disabled={disabled || (current !== null && current >= max)} onClick={() => bump(1)} className={btn}>
        <Plus className="size-4" />
      </button>
    </div>
  );
}

/* ---------- Пароль и поиск ---------- */
export function PasswordInput({ className, ...props }: Omit<InputProps, "type">) {
  const t = useUiText();
  const [shown, setShown] = React.useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <div className={cn("relative", className)}>
      <Input {...props} type={shown ? "text" : "password"} className="pr-10" />
      <button
        type="button"
        onClick={() => setShown(!shown)}
        aria-label={shown ? t.hidePassword : t.showPassword}
        className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
      >
        <Icon className="size-4" />
      </button>
    </div>
  );
}

export function SearchInput({
  value,
  defaultValue = "",
  onChange,
  placeholder,
  className,
  ...props
}: Omit<InputProps, "value" | "defaultValue" | "onChange" | "type"> & { value?: string; defaultValue?: string; onChange?: (value: string) => void }) {
  const t = useUiText();
  const [current, set] = useControlled(value, defaultValue, onChange);
  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2 text-muted-foreground" />
      <Input aria-label={t.search} {...props} type="text" role="searchbox" value={current} onChange={(e) => set(e.target.value)} placeholder={placeholder ?? t.search} className="px-11" />
      {current && (
        <button type="button" onClick={() => set("")} aria-label={t.clear} className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground">
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}

/* ---------- Телефон Узбекистана: +998 90 123 45 67 ---------- */
export function formatUzPhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  const local = (digits.startsWith("998") ? digits.slice(3) : digits).slice(0, 9);
  if (!local) return "";
  return ["+998", local.slice(0, 2), local.slice(2, 5), local.slice(5, 7), local.slice(7, 9)].filter(Boolean).join(" ");
}
export const isUzPhone = (s: string) => /^998\d{9}$/.test(s.replace(/\D/g, ""));

export function PhoneInput({
  value,
  defaultValue = "",
  onChange,
  ...props
}: Omit<InputProps, "value" | "defaultValue" | "onChange" | "type"> & { value?: string; defaultValue?: string; onChange?: (value: string) => void }) {
  const [current, set] = useControlled(value, defaultValue, onChange);
  return <Input placeholder="+998 __ ___ __ __" autoComplete="tel" {...props} type="tel" inputMode="tel" value={formatUzPhone(current)} onChange={(e) => set(formatUzPhone(e.target.value))} />;
}

/* ---------- Код из SMS или приложения ---------- */
export function OtpInput({
  length = 6,
  value,
  defaultValue = "",
  onChange,
  onComplete,
  disabled,
  invalid,
  className,
}: {
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
}) {
  const t = useUiText();
  const [current, set] = useControlled(value, defaultValue, onChange);
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);
  const focus = (i: number) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();
  const commit = (next: string) => {
    set(next);
    if (next.length === length && next !== current) onComplete?.(next);
  };
  return (
    <div className={cn("flex gap-2", className)}>
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`${t.digit} ${i + 1}`}
          aria-invalid={invalid || undefined}
          disabled={disabled}
          value={current[i] ?? ""}
          onFocus={(e) => {
            // Код заполняется по порядку: пустые ячейки впереди пропускать нельзя.
            if (i > current.length) focus(current.length);
            else e.target.select();
          }}
          onChange={(e) => {
            const typed = e.target.value.replace(/\D/g, "");
            if (!typed) return;
            // В заполненной ячейке браузер отдаёт старую цифру вместе с новой.
            const digits = typed.length === 2 && current[i] ? typed.replace(current[i], "") : typed;
            const at = Math.min(i, current.length);
            commit((current.slice(0, at) + digits + current.slice(at + digits.length)).slice(0, length));
            focus(at + digits.length);
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace") {
              e.preventDefault();
              const at = current[i] ? i : i - 1;
              if (at < 0) return;
              set(current.slice(0, at) + current.slice(at + 1));
              focus(at);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              focus(i - 1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              focus(i + 1);
            }
          }}
          className="h-[58px] w-12 min-w-0 rounded-lg border-2 border-transparent bg-field text-center text-xl font-bold tabular-nums outline-none focus:border-foreground focus:bg-card disabled:opacity-60 aria-invalid:border-danger"
        />
      ))}
    </div>
  );
}

/* ---------- Загрузка файлов: перетащить или выбрать ---------- */
function accepts(file: File, accept?: string) {
  if (!accept) return true;
  return accept.split(",").some((raw) => {
    const rule = raw.trim().toLowerCase();
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule);
    if (rule.endsWith("/*")) return file.type.startsWith(rule.slice(0, -1));
    return file.type === rule;
  });
}

export function FileDrop({
  onFiles,
  accept,
  multiple,
  maxSize,
  hint,
  disabled,
  className,
}: {
  onFiles: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  /** Предел на один файл, байты. */
  maxSize?: number;
  hint?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}) {
  const t = useUiText();
  const [over, setOver] = React.useState(false);
  const [error, setError] = React.useState("");
  const take = (list: FileList | null) => {
    const files = Array.from(list ?? []).slice(0, multiple ? undefined : 1);
    const wrong = files.find((f) => !accepts(f, accept));
    const big = files.find((f) => maxSize && f.size > maxSize);
    setError(wrong ? `${t.fileWrongType}: ${wrong.name}` : big ? `${t.fileTooBig}: ${big.name}` : "");
    const ok = files.filter((f) => accepts(f, accept) && !(maxSize && f.size > maxSize));
    if (ok.length) onFiles(ok);
  };
  return (
    <div className={className}>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          if (!disabled) take(e.dataTransfer.files);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed border-border-strong bg-field px-6 py-8 text-center text-sm transition-colors focus-within:border-foreground hover:border-edge",
          over && "border-foreground bg-surface-2",
          disabled && "pointer-events-none opacity-60",
        )}
      >
        <UploadCloud className="mb-2 size-6 text-muted-foreground" />
        <span>
          {t.dropFiles} <span className="font-semibold text-brand-soft-foreground">{t.pickFiles}</span>
        </span>
        {hint && <span className="text-sm text-muted-foreground">{hint}</span>}
        <input
          type="file"
          className="sr-only"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            take(e.target.files);
            e.target.value = ""; // тот же файл можно выбрать снова
          }}
        />
      </label>
      {error && (
        <p role="alert" className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
