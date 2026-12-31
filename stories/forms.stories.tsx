import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { Checkbox, DatePicker, Field, Input, Label, RadioCard, RadioGroup, Segmented, Select, SelectItem, Switch, Textarea } from "../src";

const meta = { title: "Основа/Поля формы" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Fields: Story = {
  render: () => (
    <div className="grid max-w-md gap-4">
      <Field label="Название сайта" hint="Видно во вкладке браузера">
        <Input placeholder="INNO-MART" />
      </Field>
      <Field label="E-mail" error="Неверный e-mail">
        <Input defaultValue="info@" aria-invalid />
      </Field>
      <Field label="Описание" optional>
        <Textarea rows={3} placeholder="Коротко о компании" />
      </Field>
      <Field label="Язык по умолчанию">
        <Select defaultValue="uz">
          <SelectItem value="uz">O‘zbekcha</SelectItem>
          <SelectItem value="ru">Русский</SelectItem>
          <SelectItem value="en">English</SelectItem>
        </Select>
      </Field>
    </div>
  ),
};

export const Toggles: Story = {
  render: function Toggles() {
    const [view, setView] = React.useState<"grid" | "list">("grid");
    return (
      <div className="grid max-w-md gap-5">
        <div className="flex items-center gap-3"><Switch id="s1" defaultChecked /><Label htmlFor="s1">Сайт опубликован</Label></div>
        <div className="flex items-center gap-3"><Checkbox id="c1" defaultChecked /><Label htmlFor="c1">Уведомлять о заявках</Label></div>
        <Segmented value={view} onChange={setView} options={[{ value: "grid", label: "Плитка" }, { value: "list", label: "Список" }]} />
        <RadioGroup defaultValue="start" className="grid gap-2">
          <RadioCard value="free">Free — 1 язык, 3 страницы</RadioCard>
          <RadioCard value="start">Start — 3 языка, свой домен</RadioCard>
          <RadioCard value="business" disabled>Business — нужна оплата</RadioCard>
        </RadioGroup>
      </div>
    );
  },
};

export const Date: Story = {
  render: function DateStory() {
    const [v, setV] = React.useState<string>("");
    return (
      <div className="max-w-xs">
        <Field label="Дата публикации"><DatePicker value={v} onChange={setV} /></Field>
      </div>
    );
  },
};
