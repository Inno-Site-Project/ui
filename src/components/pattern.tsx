import * as React from "react";
import { cn } from "../lib/utils";
import { arts, shapes } from "../lib/pattern-shapes";

/* Узоры Inno. Тон задаёт цвета рисунка: quiet на карточке и фоне (меняется с темой),
   orange на оранжевой обложке, dark на чёрном, peach на персиковом. */
export type PatternTone = "quiet" | "orange" | "dark" | "peach";

const tones: Record<PatternTone, Record<string, string>> = {
  quiet: { "--pt-line": "var(--pattern-line)", "--pt-soft": "var(--pattern-soft)", "--pt-main": "var(--brand)", "--pt-ink": "var(--foreground)" },
  orange: { "--pt-line": "#ff9650", "--pt-soft": "#ffb27d", "--pt-main": "#ffffff", "--pt-ink": "#1c0b00" },
  dark: { "--pt-line": "#3b3b44", "--pt-soft": "#8a4418", "--pt-main": "#fe6703", "--pt-ink": "#f5f5f7" },
  peach: { "--pt-line": "#ffc49b", "--pt-soft": "#ffffff", "--pt-main": "#fe6703", "--pt-ink": "#17171a" },
};

export type PatternProps = {
  tone?: PatternTone;
  className?: string;
  style?: React.CSSProperties;
  /** Как рисунок ложится в место: по умолчанию заполняет его целиком. */
  fit?: string;
};

function Shape({ name, tone = "quiet", className, style, fit }: PatternProps & { name: keyof typeof shapes }) {
  const s = shapes[name];
  return (
    <svg
      aria-hidden
      viewBox={s.view}
      preserveAspectRatio={fit}
      fill="none"
      className={cn("pointer-events-none block", className)}
      style={{ ...tones[tone], ...style } as React.CSSProperties}
      dangerouslySetInnerHTML={{ __html: s.body }}
    />
  );
}

/** Улица во всю ширину: низ первого экрана, приветствие, подвал. */
export const Street = (p: PatternProps) => <Shape name="street" fit="xMidYMax slice" {...p} className={cn("h-[200px] w-full", p.className)} />;
/** Городок: угол обложки. mirror для левого угла. */
export const Town = ({ mirror, ...p }: PatternProps & { mirror?: boolean }) => <Shape name="town" fit={mirror ? "xMinYMax meet" : "xMaxYMax meet"} {...p} className={cn("w-[184px]", mirror && "-scale-x-100", p.className)} />;
/** Плитка: обложки статей, экран входа. */
export const Tiles = (p: PatternProps) => <Shape name="tiles" fit="xMidYMid slice" {...p} className={cn("size-full", p.className)} />;
/** Маршрут: связь двух мест, например сайта и домена. */
export const RouteLine = (p: PatternProps) => <Shape name="route" fit="xMidYMid slice" {...p} className={cn("size-full", p.className)} />;

/** Волна арок: тихий фон под карточками и контактами. */
export function Waves({ tone = "quiet", className, style }: PatternProps) {
  const rows = [30, 90, 150, 210, 270, 330, 390, 450];
  let grid = "";
  rows.forEach((y, r) => {
    for (let x = r % 2 ? -180 : -120; x < 1500; x += 120) grid += `M${x} ${y}a60 60 0 0 1 120 0M${x + 24} ${y}a36 36 0 0 1 72 0`;
  });
  const bright = [[24, 30], [1344, 30], [564, 90], [984, 150], [204, 210], [624, 270], [1164, 330], [264, 390], [804, 450]];
  const dots = [[420, 23], [720, 83], [900, 143], [1200, 203], [1380, 263], [120, 323], [600, 443]];
  return (
    <svg aria-hidden viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice" fill="none" className={cn("pointer-events-none block size-full", className)} style={{ ...tones[tone], ...style } as React.CSSProperties}>
      <path d={grid} stroke="var(--pt-line)" strokeWidth="2" />
      <path d={bright.map(([x, y]) => `M${x} ${y}a36 36 0 0 1 72 0`).join("")} stroke="var(--pt-main)" strokeWidth="10" />
      {dots.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="7" fill="var(--pt-ink)" />
      ))}
    </svg>
  );
}

/** Сцена продукта для входа, статей и баннеров. */
export type ProductSceneKind = "id" | "crm" | "legal" | "support" | "net" | "site";
const sceneTone: Record<ProductSceneKind, PatternTone> = { id: "orange", crm: "peach", legal: "quiet", support: "quiet", net: "dark", site: "orange" };
export const ProductScene = ({ product, ...p }: PatternProps & { product: ProductSceneKind }) => <Shape name={product} tone={sceneTone[product]} fit="xMidYMid meet" {...p} className={cn("w-full", p.className)} />;

/* Рисунки пустых экранов и состояний. lock собран из тех же фигур. */
export type ArtKind = keyof typeof arts | "lock";
const lock =
  '<path d="M10 170L350 170" stroke="var(--pt-line)" stroke-width="2" stroke-linecap="round"/><path d="M124 170V96a56 56 0 0 1 112 0V170" stroke="var(--pt-main)" stroke-width="18"/><circle cx="180" cy="128" r="16" stroke="var(--pt-ink)" stroke-width="12"/><circle cx="282" cy="156" r="8" fill="var(--pt-main)"/>';
export function Art({ kind = "empty", className, width = 300 }: { kind?: ArtKind; width?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      width={width}
      viewBox="0 0 360 180"
      fill="none"
      className={cn("block max-w-full", className)}
      style={tones.quiet as React.CSSProperties}
      dangerouslySetInnerHTML={{ __html: kind === "lock" ? lock : arts[kind] }}
    />
  );
}
