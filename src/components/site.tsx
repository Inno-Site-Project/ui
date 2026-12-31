"use client";

import * as React from "react";
import { Check, ChevronLeft, ChevronRight, Download, FileText, Share2, X } from "lucide-react";
import { cn, titleFont } from "../lib/utils";
import { Button } from "./button";
import { isUzPhone, PhoneInput } from "./controls";
import { Rating } from "./data";
import { Input } from "./input";
import { useUiText } from "./locale";
import { Avatar } from "./misc";
import { ArrowLink, SmartLink } from "./navigation";

/* ---------- Детали страниц сайта ----------
   Из них собираются секции: сетка, заголовки, карточки, цитата, файл, форма.
   Готовые секции конструктора лежат отдельно, в @innosite/blocks. */

export function Container({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-4 md:px-6", className)} {...props} />;
}

export function Section({ tone = "plain", className, ...props }: React.HTMLAttributes<HTMLElement> & { tone?: "plain" | "surface" | "dark" }) {
  const tones = { plain: "", surface: "bg-surface-2", dark: "dark bg-background text-foreground" };
  return <section className={cn("py-10 md:py-16", tones[tone], className)} {...props} />;
}

const headingSizes = {
  1: "text-[clamp(30px,4vw,48px)] leading-[1.1] font-bold",
  2: "text-[clamp(24px,3vw,36px)] leading-[1.15] font-bold",
  3: "text-[clamp(20px,2.2vw,26px)] leading-[1.25] font-bold",
  4: "text-lg leading-[1.3] font-bold",
};
export function Heading({ level = 2, className, ...props }: React.HTMLAttributes<HTMLHeadingElement> & { level?: 1 | 2 | 3 | 4 }) {
  const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4";
  return <Tag className={cn("font-display tracking-tight text-balance", headingSizes[level], className)} {...props} />;
}

export function SectionHeader({ title, description, link, className }: { title: React.ReactNode; description?: React.ReactNode; link?: { label: React.ReactNode; href: string; external?: boolean }; className?: string }) {
  return (
    <div className={cn("mb-8 flex flex-wrap items-end justify-between gap-4", className)}>
      <div className="min-w-0">
        <Heading level={2}>{title}</Heading>
        {description && <p className="mt-2 max-w-2xl text-base text-muted-foreground">{description}</p>}
      </div>
      {link && (
        <ArrowLink href={link.href} external={link.external}>
          {link.label}
        </ArrowLink>
      )}
    </div>
  );
}

/** Текст статьи: абзацы, списки, ссылки, таблицы, код внутри одного контейнера. */
export function Prose({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "max-w-[70ch] text-base leading-[1.65] [&>*+*]:mt-4 [&_a]:text-brand-soft-foreground [&_a]:underline [&_a]:underline-offset-4 [&_code]:rounded-xs [&_code]:bg-surface-2 [&_code]:px-1 [&_code]:font-mono [&_code]:text-[0.9em] [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_img]:rounded-xl [&_li+li]:mt-1 [&_mark]:bg-brand-soft [&_mark]:text-inherit [&_ol]:list-decimal [&_ol]:pl-6 [&_td]:border [&_td]:border-border [&_td]:p-2.5 [&_th]:border [&_th]:border-border [&_th]:bg-surface [&_th]:p-2.5 [&_th]:text-left [&_ul]:list-disc [&_ul]:pl-6",
        className,
      )}
      {...props}
    />
  );
}

/* ---------- Карточки ---------- */
const panelClass = "overflow-hidden rounded-2xl bg-card";
const linkClass = "group block rounded-2xl outline-none transition-shadow hover:shadow-pop focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring";

function MaybeLink({ href, external, className, children }: { href?: string; external?: boolean; className?: string; children: React.ReactNode }) {
  if (!href) return <div className={className}>{children}</div>;
  return (
    <SmartLink href={href} external={external} className={cn(linkClass, className)}>
      {children}
    </SmartLink>
  );
}

export function MediaCard({
  title,
  description,
  image,
  imageAlt = "",
  layout = "vertical",
  imagePosition = "start",
  href,
  external,
  children,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  /** vertical — картинка сверху, horizontal — сбоку, compact — маленькая иконка сбоку. */
  layout?: "vertical" | "horizontal" | "compact";
  imagePosition?: "start" | "end";
  href?: string;
  external?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  const end = imagePosition === "end";
  const box = {
    vertical: end ? "flex-col-reverse" : "flex-col",
    horizontal: end ? "flex-col sm:flex-row-reverse" : "flex-col sm:flex-row",
    compact: cn("items-center gap-4 p-4", end && "flex-row-reverse"),
  }[layout];
  const img = {
    vertical: "aspect-[16/9] w-full object-cover",
    horizontal: "aspect-[16/9] w-full object-cover sm:aspect-auto sm:w-2/5",
    compact: "size-12 rounded-md object-contain",
  }[layout];
  return (
    <MaybeLink href={href} external={external} className={cn("h-full", className)}>
      <article className={cn(panelClass, "flex h-full", box)}>
        {image && <img src={image} alt={imageAlt} loading="lazy" className={cn("block shrink-0", img)} />}
        <div className={cn("min-w-0 flex-1", layout !== "compact" && "p-5")}>
          <h3 className={cn("type-display", layout === "compact" ? "text-[15px]" : "text-lg leading-snug", href && "group-hover:text-brand-soft-foreground")}>{title}</h3>
          {description && <p className={cn("text-muted-foreground", layout === "compact" ? "text-[13px]" : "mt-1.5 text-[15px] leading-relaxed")}>{description}</p>}
          {children && <div className="mt-4">{children}</div>}
        </div>
      </article>
    </MaybeLink>
  );
}

export function NewsCard({ title, excerpt, image, date, href, layout = "vertical", className }: { title: React.ReactNode; excerpt?: React.ReactNode; image?: string; date?: React.ReactNode; href: string; layout?: "vertical" | "row"; className?: string }) {
  const row = layout === "row";
  return (
    <SmartLink href={href} className={cn("group flex rounded-xl outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring", row ? "gap-4" : cn(panelClass, "h-full flex-col transition-shadow hover:shadow-pop"), className)}>
      {image && <img src={image} alt="" loading="lazy" className={cn("block shrink-0 object-cover", row ? "aspect-[16/9] w-2/5 rounded-lg" : "aspect-[2/1] w-full")} />}
      <div className={cn("min-w-0", !row && "p-5")}>
        {date && <p className="mb-1 text-[13px] text-muted-foreground">{date}</p>}
        <h3 className={cn("type-display group-hover:text-brand-soft-foreground", row ? "text-base leading-snug" : "text-xl leading-tight")}>{title}</h3>
        {excerpt && <p className="mt-1.5 line-clamp-2 text-[15px] text-muted-foreground">{excerpt}</p>}
      </div>
    </SmartLink>
  );
}

export function PersonCard({ name, role, photo, children, className }: { name: string; role?: React.ReactNode; photo?: string; children?: React.ReactNode; className?: string }) {
  return (
    <article className={className}>
      {photo ? (
        <img src={photo} alt={name} loading="lazy" className="block aspect-[3/4] w-full rounded-xl bg-surface-2 object-cover" />
      ) : (
        <div className="flex aspect-[3/4] w-full items-center justify-center rounded-xl bg-surface-2">
          <Avatar name={name} size={88} />
        </div>
      )}
      <h3 className={cn("mt-3 text-lg leading-tight", titleFont(name))}>{name}</h3>
      {role && <p className="mt-0.5 text-[15px] text-muted-foreground">{role}</p>}
      {children}
    </article>
  );
}

export function ReviewCard({ author, role, avatar, rating, children, className }: { author: string; role?: React.ReactNode; avatar?: string; rating?: number; children: React.ReactNode; className?: string }) {
  return (
    <article className={cn(panelClass, "flex h-full flex-col gap-4 p-5", className)}>
      {rating !== undefined && <Rating value={rating} />}
      <blockquote className="flex-1 text-[15px] leading-relaxed">{children}</blockquote>
      <footer className="flex items-center gap-3 border-t border-border pt-4">
        <Avatar name={author} src={avatar} size={44} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{author}</p>
          {role && <p className="truncate text-[13px] text-muted-foreground">{role}</p>}
        </div>
      </footer>
    </article>
  );
}

export function LogoTile({ name, logo, href, className }: { name: string; logo?: string; href?: string; className?: string }) {
  return (
    <MaybeLink href={href} external className={className}>
      <div className={cn(panelClass, "flex aspect-[3/2] items-center justify-center p-6")}>
        {logo ? <img src={logo} alt={name} loading="lazy" className="max-h-full max-w-full object-contain" /> : <span className="text-center text-sm font-semibold text-muted-foreground">{name}</span>}
      </div>
    </MaybeLink>
  );
}

/* ---------- Цифры ---------- */

/** Число в начале строки растёт от нуля, когда попадает на экран: «150+», «50 млн», «99%». */
export function CountUp({ value, duration = 1500, className }: { value: string; duration?: number; className?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = React.useState(value);
  React.useEffect(() => {
    setDisplay(value);
    const m = value.trim().match(/^(\d[\d\s]*)(.*)$/);
    const num = m ? Number(m[1].replace(/\s/g, "")) : 0;
    const el = ref.current;
    // Дробные числа и «меньше движения» в системе показываем сразу.
    if (!m || !num || /^[.,]\d/.test(m[2]) || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const grouped = /\d\s\d/.test(m[1]);
    const tail = (m[1].match(/\s+$/)?.[0] ?? "") + m[2];
    const show = (n: number) => setDisplay((grouped ? new Intl.NumberFormat("ru-RU").format(n) : String(n)) + tail);
    show(0);
    let raf = 0;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          if (p >= 1) return setDisplay(value);
          show(Math.round(num * (1 - (1 - p) ** 3)));
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {display}
    </span>
  );
}

export function StatTile({ value, label, icon, className }: { value: string; label: React.ReactNode; icon?: React.ReactNode; className?: string }) {
  return (
    <div className={cn(panelClass, "flex items-center gap-4 p-5", className)}>
      {icon && <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-soft-foreground [&_svg]:size-7">{icon}</div>}
      <div className="min-w-0">
        <p className="font-display text-[28px] leading-tight type-display">
          <CountUp value={value} />
        </p>
        <p className="mt-0.5 text-[15px] text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

/* ---------- Цитата, список с галочками, файл ---------- */
export function Quote({ children, author, className }: { children: React.ReactNode; author?: React.ReactNode; className?: string }) {
  return (
    <figure className={cn("rounded-xl bg-brand-soft px-6 py-5", className)}>
      <blockquote className="font-display text-xl leading-snug font-bold">{children}</blockquote>
      {author && <figcaption className="mt-3 text-sm text-foreground-2">{author}</figcaption>}
    </figure>
  );
}

export function CheckList({ items, className }: { items: React.ReactNode[]; className?: string }) {
  return (
    <ul className={cn("grid gap-2.5 text-base", className)}>
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-soft-foreground">
            <Check className="size-3" strokeWidth={3} />
          </span>
          <span className="min-w-0">{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function formatBytes(bytes: number) {
  const units = ["Б", "КБ", "МБ", "ГБ"];
  let size = bytes;
  let i = 0;
  while (size >= 1024 && i < units.length - 1) {
    size /= 1024;
    i++;
  }
  return `${i ? size.toFixed(1).replace(".0", "").replace(".", ",") : size} ${units[i]}`;
}

export function FileLink({ name, href, size, className }: { name: string; href: string; size?: number; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn("group flex items-center gap-3 rounded-xl bg-control p-3 transition-colors hover:bg-control-hover", className)}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-surface-2 text-foreground-2">
        <FileText className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold">{name}</span>
        {size !== undefined && <span className="block text-[13px] text-muted-foreground">{formatBytes(size)}</span>}
      </span>
      <Download className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
    </a>
  );
}

/* ---------- Карусель ---------- */
export function Carousel({ children, interval, label, className }: { children: React.ReactNode; /** Автолистание, мс. */ interval?: number; label?: string; className?: string }) {
  const t = useUiText();
  const slides = React.Children.toArray(children);
  const track = React.useRef<HTMLDivElement>(null);
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const count = slides.length;
  const go = React.useCallback(
    (i: number) => {
      const el = track.current;
      if (el) el.scrollTo({ left: ((i + count) % count) * el.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    },
    [count],
  );
  React.useEffect(() => {
    if (!interval || paused || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => go(index + 1), interval);
    return () => clearTimeout(id);
  }, [interval, paused, index, count, go]);
  const arrow = "absolute top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-pop hover:bg-card";
  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("relative", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={track}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <div key={i} role="group" aria-label={`${t.slide} ${i + 1} / ${count}`} inert={i !== index} className="w-full shrink-0 snap-center">
            {s}
          </div>
        ))}
      </div>
      {count > 1 && (
        <>
          <button type="button" aria-label={t.prevSlide} onClick={() => go(index - 1)} className={cn(arrow, "left-3")}>
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" aria-label={t.nextSlide} onClick={() => go(index + 1)} className={cn(arrow, "right-3")}>
            <ChevronRight className="size-5" />
          </button>
          <div className="mt-3 flex justify-center">
            {slides.map((_, i) => (
              <button key={i} type="button" aria-label={`${t.slide} ${i + 1}`} aria-current={i === index || undefined} onClick={() => go(i)} className="group cursor-pointer p-1.5">
                <span className={cn("block h-1.5 rounded-full transition-all", i === index ? "w-6 bg-brand" : "w-1.5 bg-border-strong group-hover:bg-muted-foreground")} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- Поделиться ---------- */
export function ShareButton({ title, url, className }: { title: string; url?: string; className?: string }) {
  const t = useUiText();
  const [copied, setCopied] = React.useState(false);
  const share = async () => {
    const target = url ?? window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url: target });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return; // человек сам закрыл окно
      }
    }
    try {
      await navigator.clipboard.writeText(target);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // буфер обмена запрещён браузером
    }
  };
  return (
    <Button variant="outline" size="sm" onClick={share} className={className}>
      {copied ? <Check className="text-success" /> : <Share2 />}
      <span aria-live="polite">{copied ? t.linkCopied : t.share}</span>
    </Button>
  );
}

/* ---------- Согласие на cookie (хранение решения — на стороне сайта) ---------- */
export function CookieBanner({
  open,
  onAccept,
  onDecline,
  onClose,
  title,
  children,
  policyHref,
  className,
}: {
  open: boolean;
  onAccept: () => void;
  onDecline: () => void;
  /** Крестик: скрыть без решения. Без onClose крестика нет. */
  onClose?: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
  policyHref?: string;
  className?: string;
}) {
  const t = useUiText();
  const id = React.useId();
  if (!open) return null;
  return (
    <div role="region" aria-labelledby={id} className={cn("fixed inset-x-4 bottom-4 z-50 rounded-2xl bg-popover p-5 shadow-modal sm:left-auto sm:w-[400px]", className)}>
      <div className="flex items-start justify-between gap-3">
        <h2 id={id} className="font-display text-base type-display">
          {title ?? t.cookieTitle}
        </h2>
        {onClose && (
          <button type="button" onClick={onClose} aria-label={t.close} className="-m-1 cursor-pointer rounded-xs p-1 text-muted-foreground hover:bg-surface-2 hover:text-foreground">
            <X className="size-4" />
          </button>
        )}
      </div>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {children ?? t.cookieText}{" "}
        {policyHref && (
          <a href={policyHref} className="text-brand-soft-foreground underline underline-offset-4">
            {t.learnMore}
          </a>
        )}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button variant="outline" onClick={onDecline}>
          {t.decline}
        </Button>
        <Button onClick={onAccept}>{t.accept}</Button>
      </div>
    </div>
  );
}

/* ---------- Форма обратного звонка ---------- */
export function CallbackForm({
  title,
  description,
  submitLabel,
  successText,
  onSubmit,
  className,
}: {
  title?: React.ReactNode;
  description?: React.ReactNode;
  submitLabel?: React.ReactNode;
  successText?: React.ReactNode;
  /** website — поле-ловушка: человек его не видит, заполненное значит бот. Ошибка с message покажется под формой. */
  onSubmit: (data: { name: string; phone: string; website: string }) => Promise<void>;
  className?: string;
}) {
  const t = useUiText();
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [state, setState] = React.useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = React.useState("");
  const [badPhone, setBadPhone] = React.useState(false);

  if (state === "sent")
    return (
      <div role="status" className={cn("flex flex-col items-center gap-3 rounded-xl bg-success-soft px-6 py-10 text-center", className)}>
        <span className="flex size-12 items-center justify-center rounded-full bg-card text-success">
          <Check className="size-6" />
        </span>
        <p className="text-base font-semibold">{successText ?? t.sent}</p>
      </div>
    );

  return (
    <form
      className={cn("grid gap-3", className)}
      onSubmit={async (e) => {
        e.preventDefault();
        if (state === "sending") return;
        if (!isUzPhone(phone)) return setBadPhone(true);
        setError("");
        setState("sending");
        try {
          await onSubmit({ name: name.trim(), phone, website });
          setState("sent");
        } catch (err) {
          setError((err instanceof Error && err.message) || t.sendError);
          setState("idle");
        }
      }}
    >
      {(title || description) && (
        <div className="mb-1">
          {title && <Heading level={3}>{title}</Heading>}
          {description && <p className="mt-1.5 text-[15px] text-muted-foreground">{description}</p>}
        </div>
      )}
      <Input required maxLength={120} autoComplete="name" aria-label={t.name} placeholder={t.name} value={name} onChange={(e) => setName(e.target.value)} className="h-11" />
      <PhoneInput
        required
        aria-label={t.phone}
        aria-invalid={badPhone || undefined}
        value={phone}
        onChange={(v) => {
          setPhone(v);
          setBadPhone(false);
        }}
        className="h-11"
      />
      <input tabIndex={-1} autoComplete="off" aria-hidden value={website} onChange={(e) => setWebsite(e.target.value)} name="website" className="absolute -left-[9999px] size-px" />
      <Button type="submit" size="lg" loading={state === "sending"}>
        {submitLabel ?? t.send}
      </Button>
      {error && (
        <p role="alert" className="text-[13px] text-danger">
          {error}
        </p>
      )}
    </form>
  );
}
