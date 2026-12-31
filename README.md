# InnoMart UI

Единый стиль продуктов InnoMart: Inno-ID, Inno-CRM, консоль Inno-Site. Компоненты React на Tailwind CSS 4 и Radix, со светлой и тёмной темой и подписями на русском, узбекском и английском.

Для сайтов компаний есть вторая библиотека, [`@innomart/corporate-ui`](https://github.com/Inno-Site-Project/corporate-ui): квадратный вид innomart.uz.

## Как выглядит

- Серый фон `#eff0f3`, белые карточки со скруглением 28, без рамок.
- Чёрная главная кнопка `#17171a`. Оранжевый `#fe6703` только для акцентов: обложек, счётчиков, графиков.
- Заголовки, названия и крупные суммы набраны Unbounded 600 (класс `type-display`), остальное Onest.
- Источник всех значений: `styles/tokens.css`.

## Установка

```bash
npm install @innomart/ui
```

**Проект на Tailwind CSS 4.** Поставьте ещё `tw-animate-css` и подключите токены. Где лежат классы компонентов, файл покажет Tailwind сам.

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "@innomart/ui/styles/tokens.css";
```

**Проект без Tailwind.** Подключите готовый файл, в нём все стили компонентов:

```ts
import "@innomart/ui/styles.css";
```

Шрифты в пакет не входят. Подключите Onest 400–700 и Unbounded 600 через `next/font` (переменные `--font-ui` и `--font-title`) или с Google Fonts.

## Первый экран

```tsx
import { Button, Card, CardBody, CardHeader, ToastProvider, TooltipProvider } from "@innomart/ui";

export function App() {
  return (
    <TooltipProvider>
      <ToastProvider>
        <Card>
          <CardHeader title="Заказы" description="За сегодня" />
          <CardBody><Button>Создать заказ</Button></CardBody>
        </Card>
      </ToastProvider>
    </TooltipProvider>
  );
}
```

## Ссылки и роутер

Без настройки ссылки внутри компонентов обычные, `<a>`. Чтобы они переходили через роутер приложения, оберните его один раз.

```tsx
// Next.js
import { NextLinkProvider } from "@innomart/ui/next";
<NextLinkProvider>{children}</NextLinkProvider>

// Другой роутер: компонент, который принимает href
import { LinkProvider } from "@innomart/ui";
<LinkProvider component={MyLink}>{children}</LinkProvider>
```

## Язык и тема

```tsx
import { UiLocaleProvider } from "@innomart/ui";
<UiLocaleProvider locale="uz">{children}</UiLocaleProvider>   // ru, uz, en
```

Тёмная тема включается классом `dark` на `<html>`.

## Что есть

| Группа | Компоненты |
|---|---|
| Действия | Button, DropdownMenu, Popover, Tooltip, Segmented |
| Поля | Input, Textarea, Field, Select, Combobox, Checkbox, Switch, Calendar, DatePicker, TimePicker, DateTimePicker, PhoneInput |
| Окна | Dialog, Sheet, ConfirmDialog, Toast |
| Данные | Card, Table, Badge, Avatar, Tabs, Accordion, Progress, StatCard, графики |
| Страницы сайта | Container, Section, Heading, карточки, цитата, файл, форма, согласие на cookie |
| Узоры | обложки и рисунки Inno |

`Select` принимает обычные `<option>`, а `onChange` отдаёт `e.target.value`, но системный список не открывается. Даты хранятся строками: `2026-12-20`, `09:00`, `2026-12-20T09:00`.

## Разработка

```bash
npm run storybook        # все примеры, http://localhost:6006
npm run build            # готовый пакет в папке package
```

Новый компонент кладите вместе с примером в `stories`.

Публикуется только собранная папка: `npm publish ./package --access public`. Сам корень помечен `private`, чтобы исходники не ушли в npm по ошибке.

## Лицензия

[MIT](LICENSE). Код можно использовать и менять, в том числе в платных продуктах. Лицензия не даёт прав на название и логотип InnoMart. Чужой код перечислен в [THIRD_PARTY.md](THIRD_PARTY.md).
