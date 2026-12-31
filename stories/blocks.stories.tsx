import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileText, Plus, Users } from "lucide-react";
import { BarChart, Button, Callout, CodeBlock, CopyField, EmptyState, PageHeader, PlanGate, StatCard, Stepper } from "../src";

const meta = { title: "Блоки консоли" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Header: Story = {
  name: "Заголовок страницы",
  render: () => <PageHeader title="Сайты" description="Все сайты компании INNO-MART" actions={<Button><Plus />Новый сайт</Button>} />,
};

export const Stats: Story = {
  name: "Показатели",
  render: () => (
    <div className="grid max-w-3xl grid-cols-3 gap-4">
      <StatCard label="Посещения" value="1 284" delta={{ value: "+12%", up: true }} spark={[3, 5, 4, 8, 7, 9, 12]} />
      <StatCard label="Заявки" value="18" icon={<FileText className="size-4" />} hint="за 30 дней" />
      <StatCard label="Участники" value="3" icon={<Users className="size-4" />} />
    </div>
  ),
};

export const Chart: Story = { name: "Столбцы", render: () => <div className="max-w-md"><BarChart data={[4, 8, 6, 10, 7, 12, 9]} labels={["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]} /></div> };

export const Empty: Story = {
  name: "Пустое состояние",
  render: () => <EmptyState icon={<FileText className="size-6" />} title="Пока нет новостей" description="Первая новость появится здесь" action={<Button>Написать</Button>} />,
};

export const Callouts: Story = {
  name: "Сообщения",
  render: () => (
    <div className="grid max-w-lg gap-3">
      {(["info", "success", "warning", "danger", "brand"] as const).map((t) => <Callout key={t} tone={t} title={t}>Текст сообщения.</Callout>)}
      <PlanGate plan="Start" feature="Свой домен" />
    </div>
  ),
};

export const Misc: Story = {
  name: "Шаги, код, копирование",
  render: () => (
    <div className="grid max-w-lg gap-4">
      <Stepper steps={["О компании", "Логотип", "Участники", "Готово"]} current={1} />
      <CodeBlock code={'curl https://api.on-inno.site/v1/sites -H "Authorization: Bearer …"'} />
      <CopyField value="inno-mart.on-inno.site" />
    </div>
  ),
};
