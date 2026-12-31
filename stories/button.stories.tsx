import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "../src";

const meta = {
  title: "Основа/Кнопка",
  component: Button,
  args: { children: "Сохранить", variant: "primary", size: "md" },
  argTypes: {
    variant: { control: "select", options: ["primary", "dark", "outline", "ghost", "soft", "danger", "danger-outline", "link"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg", "icon", "icon-sm"] },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Основная</Button>
      <Button variant="dark">Тёмная</Button>
      <Button variant="outline">Контурная</Button>
      <Button variant="ghost">Прозрачная</Button>
      <Button variant="soft">Мягкая</Button>
      <Button variant="danger"><Trash2 />Удалить</Button>
      <Button variant="danger-outline">Отключить</Button>
      <Button variant="link">Ссылка</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">32 px</Button>
      <Button size="md">36 px</Button>
      <Button size="lg">44 px</Button>
      <Button size="icon" aria-label="Добавить"><Plus /></Button>
      <Button size="icon-sm" variant="outline" aria-label="Добавить"><Plus /></Button>
      <Button disabled>Недоступна</Button>
    </div>
  ),
};
