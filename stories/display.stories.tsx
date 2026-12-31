import type { Meta, StoryObj } from "@storybook/react-vite";
import { Globe } from "lucide-react";
import { Avatar, Badge, Button, Card, CardBody, CardFooter, CardHeader, Kbd, Progress, Separator, Skeleton, StatusDot, Table, Tabs, TabsContent, TabsList, TabsTrigger, Td, Th, THead, Tr } from "../src";

const meta = { title: "Основа/Отображение" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Badges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(["neutral", "brand", "success", "warning", "danger", "info", "dark", "outline"] as const).map((t) => (
        <Badge key={t} tone={t} dot={t === "success"}>{t}</Badge>
      ))}
    </div>
  ),
};

export const CardExample: Story = {
  name: "Карточка",
  render: () => (
    <Card className="max-w-lg">
      <CardHeader title="Языки сайта" description="Активные языки в порядке показа" action={<Button size="sm" variant="outline">Добавить</Button>} />
      <CardBody className="grid gap-3 text-sm">
        <div className="flex items-center gap-2"><Globe className="size-4" />O‘zbekcha <Badge tone="brand">по умолчанию</Badge></div>
        <div className="flex items-center gap-2"><Globe className="size-4" />Русский</div>
      </CardBody>
      <CardFooter><span className="text-muted-foreground">2 из 3 по тарифу</span><Progress value={66} className="w-32" /></CardFooter>
    </Card>
  ),
};

export const TabsExample: Story = {
  name: "Вкладки",
  render: () => (
    <Tabs defaultValue="general" className="max-w-lg">
      <TabsList>
        <TabsTrigger value="general">Общие</TabsTrigger>
        <TabsTrigger value="seo">SEO</TabsTrigger>
        <TabsTrigger value="security">Безопасность</TabsTrigger>
      </TabsList>
      <TabsContent value="general" className="py-4 text-sm">Название, контакты, филиалы.</TabsContent>
      <TabsContent value="seo" className="py-4 text-sm">Шаблон заголовка, описание, редиректы.</TabsContent>
      <TabsContent value="security" className="py-4 text-sm">Капча и cookie-баннер.</TabsContent>
    </Tabs>
  ),
};

export const Misc: Story = {
  name: "Аватары, статусы, загрузка",
  render: () => (
    <div className="grid max-w-lg gap-4">
      <div className="flex items-center gap-3">
        <Avatar name="Muhammadiy" /><Avatar name="Георгий" size={40} /><Avatar name="INNO-MART" square />
        <Kbd>⌘</Kbd><Kbd>K</Kbd>
      </div>
      <div className="flex items-center gap-4 text-sm">
        {(["online", "degraded", "offline", "pending"] as const).map((s) => (
          <span key={s} className="flex items-center gap-2"><StatusDot status={s} />{s}</span>
        ))}
      </div>
      <Separator />
      <div className="grid gap-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-4 w-1/2" /></div>
    </div>
  ),
};

export const TableExample: Story = {
  name: "Таблица",
  render: () => (
    <Card className="max-w-2xl">
      <Table>
        <THead><Tr><Th>Сайт</Th><Th>Тариф</Th><Th>Статус</Th></Tr></THead>
        <tbody>
          <Tr><Td>INNO-MART</Td><Td>Start</Td><Td><Badge tone="success" dot>Опубликован</Badge></Td></Tr>
          <Tr><Td>Импорт тест</Td><Td>Free</Td><Td><Badge>Черновик</Badge></Td></Tr>
        </tbody>
      </Table>
    </Card>
  ),
};
