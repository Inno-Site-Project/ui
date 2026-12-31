import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { ChevronDown, Settings } from "lucide-react";
import {
  Button, ConfirmDialog, Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTrigger, DialogClose,
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
  Popover, PopoverContent, PopoverTrigger, Sheet, SheetBody, SheetContent, SheetHeader, SheetTrigger, Tooltip, useToast,
} from "../src";

const meta = { title: "Основа/Окна и меню" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const DialogExample: Story = {
  name: "Модальное окно",
  render: () => (
    <Dialog>
      <DialogTrigger asChild><Button>Открыть</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader icon={<Settings className="size-5" />} title="Настройки сайта" description="Изменения сохраняются сразу" />
        <DialogBody className="text-sm">Содержимое окна.</DialogBody>
        <DialogFooter><DialogClose asChild><Button variant="outline">Закрыть</Button></DialogClose><Button>Сохранить</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const Confirm: Story = {
  name: "Подтверждение с вводом",
  render: function Confirm() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>Удалить сайт</Button>
        <ConfirmDialog open={open} onOpenChange={setOpen} danger title="Удалить сайт?" description="Действие нельзя отменить." typeToConfirm="inno-mart" confirmLabel="Удалить" onConfirm={() => setOpen(false)} />
      </>
    );
  },
};

export const SheetExample: Story = {
  name: "Боковая панель",
  render: () => (
    <Sheet>
      <SheetTrigger asChild><Button variant="outline">Открыть панель</Button></SheetTrigger>
      <SheetContent>
        <SheetHeader title="Заявка" description="Обратный звонок" />
        <SheetBody className="text-sm">Имя, телефон и страница, с которой пришла заявка.</SheetBody>
      </SheetContent>
    </Sheet>
  ),
};

export const Menus: Story = {
  name: "Меню, подсказка, поповер, уведомление",
  render: function Menus() {
    const toast = useToast();
    return (
      <div className="flex flex-wrap items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="outline">Действия <ChevronDown /></Button></DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Сайт</DropdownMenuLabel>
            <DropdownMenuItem>Открыть</DropdownMenuItem>
            <DropdownMenuItem>Переименовать</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Удалить</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Tooltip content="Подсказка"><Button variant="ghost">Наведите</Button></Tooltip>
        <Popover>
          <PopoverTrigger asChild><Button variant="soft">Поповер</Button></PopoverTrigger>
          <PopoverContent className="text-sm">Короткий текст в поповере.</PopoverContent>
        </Popover>
        <Button onClick={() => toast({ title: "Сохранено", description: "Настройки сайта обновлены" })}>Показать уведомление</Button>
      </div>
    );
  },
};
