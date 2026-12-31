import type { Meta, StoryObj } from "@storybook/react-vite";
import { cn } from "../src";

const meta = { title: "Токены", parameters: { layout: "padded" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const colors: [string, string[]][] = [
  ["Бренд", ["brand", "brand-hover", "brand-foreground", "brand-soft", "brand-soft-foreground"]],
  ["Главная кнопка", ["primary", "primary-hover", "primary-foreground"]],
  ["Поверхности", ["background", "card", "surface", "surface-2", "border", "border-strong", "edge"]],
  ["Текст", ["foreground", "foreground-2", "muted-foreground"]],
  ["Состояния", ["success", "success-soft", "warning", "warning-soft", "danger", "danger-soft", "info", "info-soft"]],
];

export const Colors: Story = {
  name: "Цвета",
  render: () => (
    <div className="grid gap-6">
      {colors.map(([group, names]) => (
        <section key={group}>
          <h3 className="mb-2 font-display text-sm font-bold">{group}</h3>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3">
            {names.map((n) => (
              <div key={n} className="overflow-hidden rounded-lg border border-border bg-card">
                <div className="h-14" style={{ background: `var(--${n})` }} />
                <code className="block px-2 py-1.5 text-xs">--{n}</code>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

export const Radii: Story = {
  name: "Скругления и шрифты",
  render: () => (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-4">
        {([["rounded-xs", 8], ["rounded-md", 14], ["rounded-lg", 16], ["rounded-xl", 20], ["rounded-2xl", 28], ["rounded-full", 999]] as const).map(([k, px]) => (
          <div key={k} className="grid place-items-center gap-1 text-xs">
            <div className={cn("size-16 border border-border-strong bg-surface", k)} />
            {k} · {px}
          </div>
        ))}
      </div>
      <div className="grid gap-1">
        <p className="type-display text-3xl">Unbounded 600: заголовки, названия и суммы 1 284</p>
        <p className="text-base">Onest 400: основной текст. Серый фон, белые карточки, чёрная главная кнопка и оранжевый акцент.</p>
        <p className="font-mono text-sm">ui-monospace: код и адреса: inno-mart.on-inno.site</p>
      </div>
    </div>
  ),
};
