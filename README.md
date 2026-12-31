# InnoMart UI

Единый стиль продуктов InnoMart: Inno-ID, Inno-CRM, консоль Inno-Site. Компоненты React на Radix с готовым CSS, без Tailwind, со светлой и тёмной темой и подписями на русском, узбекском и английском.

Для сайтов компаний есть вторая библиотека, [`@innomart/corporate-ui`](https://github.com/Inno-Site-Project/corporate-ui): квадратный вид innomart.uz.

## Как выглядит

- Серый фон `#eff0f3`, белые карточки со скруглением 28, без рамок.
- Чёрная главная кнопка `#17171a`. Оранжевый `#fe6703` только для акцентов: обложек, счётчиков, графиков.
- Заголовки, названия и крупные суммы набраны Unbounded 600, остальное Onest.
- Источник всех значений: `styles/tokens.css` в репозитории.

## Установка

```bash
npm install @innomart/ui
```

```ts
import "@innomart/ui/styles.css";
```

Больше ничего настраивать не нужно. Tailwind, PostCSS и плагины сборщика не требуются, стили уже собраны.

Шрифты в пакет не входят. Подключите Onest 400–700 и Unbounded 600 через `next/font` (переменные `--iu-font-ui` и `--iu-font-title` на `<html>`) или с Google Fonts.

## Классы и стили

Классы в пакете собраны как на facebook.com: один короткий класс на одно свойство, например `x736zzq1`. Одинаковые свойства разных компонентов делят один класс, поэтому файл стилей маленький. Имена классов внутренние и меняются между версиями, не пишите по ним свои селекторы.

Вид меняется так:

```tsx
// Готовые варианты
<Button variant="outline" size="lg">Создать</Button>

// Свой класс, style и ref доходят до элемента
<Button ref={ref} className="my-button" style={{ width: 240 }}>Создать</Button>
```

```css
/* Цвета и шрифты всей библиотеки */
:root { --iu-brand: #0a7cff; }
.dark { --iu-brand: #4da0ff; }
```

Свой CSS подключайте после `styles.css`, тогда при равном весе селектора побеждает он. Все переменные начинаются с `--iu-`, поэтому не пересекаются с переменными сайта: `--iu-primary`, `--iu-brand`, `--iu-background`, `--iu-card`, `--iu-foreground`, `--iu-border`, `--iu-danger` и другие, полный список в правиле `:root` файла `styles.css`.

Шрифт заголовка для своего текста отдаёт функция: `<h1 className={titleFont("Заказы")}>`.

Сброс браузерных стилей действует только на элементы библиотеки. На всю страницу `styles.css` ставит фон, цвет и шрифт `html` и `body`, но в слабом слое: любое ваше правило для `body` их перекроет.

**Проект на Tailwind CSS 4 или с каскадными слоями.** Возьмите `styles.layer.css`: в нём всё лежит в слое `innomart`, поэтому классы Tailwind в `className` перекрывают стили библиотеки.

```css
@layer theme, base, innomart, components, utilities;
@import "tailwindcss";
@import "@innomart/ui/styles.layer.css";
```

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

Исходники написаны на Tailwind CSS: он нужен только здесь, для разработки. При сборке `scripts/atomic.mjs` превращает его классы в короткие и собирает готовый CSS. Какой класс во что превратился, видно в `classes.json` после сборки. Имена классов пишите целиком и соединяйте через `cn()`, а не шаблонной строкой.

Публикуется только собранная папка: `npm publish ./package --access public`. Сам корень помечен `private`, чтобы исходники не ушли в npm по ошибке.

## Лицензия

[MIT](LICENSE). Код можно использовать и менять, в том числе в платных продуктах. Лицензия не даёт прав на название и логотип InnoMart. Чужой код перечислен в [THIRD_PARTY.md](THIRD_PARTY.md).
