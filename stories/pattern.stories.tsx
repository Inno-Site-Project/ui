import type { Meta, StoryObj } from "@storybook/react-vite";
import { Art, ProductScene, RouteLine, Street, Tiles, Town, Waves, type PatternTone } from "../src/components/pattern";
import { cn } from "../src";

const meta: Meta = { title: "Узоры" };
export default meta;

const bg: Record<PatternTone, string> = { quiet: "bg-card", orange: "bg-[#fe6703]", dark: "bg-[#17171a]", peach: "bg-[#ffe6d5]" };
const tones = ["quiet", "orange", "dark", "peach"] as const;

export const Patterns: StoryObj = {
  name: "Улица, плитка, волна, маршрут",
  render: () => (
    <div className="grid gap-4">
      {[Street, Tiles, Waves, RouteLine].map((P, i) => (
        <div key={i} className="grid gap-4 lg:grid-cols-4">
          {tones.map((t) => (
            <div key={t} className={cn("flex h-[200px] items-end overflow-hidden rounded-2xl", bg[t])}>
              <P tone={t} />
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Scenes: StoryObj = {
  name: "Сцены продуктов",
  render: () => (
    <div className="grid gap-4 lg:grid-cols-3">
      {(["id", "crm", "legal", "support", "net", "site"] as const).map((p) => (
        <div key={p} className={cn("overflow-hidden rounded-2xl", { id: bg.orange, crm: bg.peach, legal: bg.quiet, support: bg.quiet, net: bg.dark, site: bg.orange }[p])}>
          <ProductScene product={p} />
        </div>
      ))}
    </div>
  ),
};

export const States: StoryObj = {
  name: "Пустые экраны и городок",
  render: () => (
    <div className="flex flex-wrap gap-4">
      {(["empty", "404", "ok", "offline", "lock"] as const).map((k) => (
        <div key={k} className="rounded-2xl bg-card p-6">
          <Art kind={k} width={240} />
        </div>
      ))}
      <div className={cn("rounded-2xl p-6", bg.orange)}>
        <Town tone="orange" />
      </div>
    </div>
  ),
};
