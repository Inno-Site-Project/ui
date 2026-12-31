"use client";

import * as React from "react";

/* ---------- Язык встроенных подписей ----------
   Подписи внутри компонентов («Закрыть», «Ничего не найдено», месяцы календаря).
   По умолчанию русский. Для сайта на другом языке оберните приложение:
   <UiLocaleProvider locale="uz">…</UiLocaleProvider> */

const ru = {
  close: "Закрыть",
  cancel: "Отмена",
  confirm: "Подтвердить",
  optional: "необязательно",
  choose: "Выберите…",
  search: "Поиск",
  nothingFound: "Ничего не найдено",
  clear: "Очистить",
  remove: "Убрать",
  addTag: "Добавить…",
  selected: "Выбрано",
  copy: "Копировать",
  copied: "Скопировано",
  share: "Поделиться",
  linkCopied: "Ссылка скопирована",
  showPassword: "Показать пароль",
  hidePassword: "Скрыть пароль",
  increase: "Больше",
  decrease: "Меньше",
  digit: "Цифра",
  chooseDate: "Выберите дату",
  today: "Сегодня",
  prevMonth: "Предыдущий месяц",
  nextMonth: "Следующий месяц",
  months: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
  week: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
  breadcrumbs: "Навигация",
  pages: "Страницы",
  prevPage: "Предыдущая страница",
  nextPage: "Следующая страница",
  prevSlide: "Назад",
  nextSlide: "Вперёд",
  slide: "Слайд",
  dropFiles: "Перетащите файлы сюда или",
  pickFiles: "выберите на устройстве",
  fileTooBig: "Файл слишком большой",
  fileWrongType: "Этот тип файла не подходит",
  rating: "Оценка",
  language: "Язык",
  chooseLanguage: "Выберите язык",
  cookieTitle: "Файлы cookie",
  cookieText: "Мы используем файлы cookie, чтобы сайт работал лучше.",
  learnMore: "Подробнее",
  accept: "Принять",
  decline: "Отклонить",
  name: "Ваше имя",
  phone: "Телефон",
  send: "Отправить",
  sent: "Спасибо! Мы скоро перезвоним.",
  sendError: "Не получилось отправить. Попробуйте ещё раз.",
};
export type UiText = typeof ru;

const uz: UiText = {
  close: "Yopish",
  cancel: "Bekor qilish",
  confirm: "Tasdiqlash",
  optional: "ixtiyoriy",
  choose: "Tanlang…",
  search: "Qidirish",
  nothingFound: "Hech narsa topilmadi",
  clear: "Tozalash",
  remove: "Olib tashlash",
  addTag: "Qo‘shish…",
  selected: "Tanlandi",
  copy: "Nusxalash",
  copied: "Nusxalandi",
  share: "Ulashish",
  linkCopied: "Havola nusxalandi",
  showPassword: "Parolni ko‘rsatish",
  hidePassword: "Parolni yashirish",
  increase: "Ko‘proq",
  decrease: "Kamroq",
  digit: "Raqam",
  chooseDate: "Sanani tanlang",
  today: "Bugun",
  prevMonth: "Oldingi oy",
  nextMonth: "Keyingi oy",
  months: ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"],
  week: ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"],
  breadcrumbs: "Navigatsiya",
  pages: "Sahifalar",
  prevPage: "Oldingi sahifa",
  nextPage: "Keyingi sahifa",
  prevSlide: "Orqaga",
  nextSlide: "Oldinga",
  slide: "Slayd",
  dropFiles: "Fayllarni shu yerga tashlang yoki",
  pickFiles: "qurilmadan tanlang",
  fileTooBig: "Fayl hajmi juda katta",
  fileWrongType: "Bu turdagi fayl mos emas",
  rating: "Baho",
  language: "Til",
  chooseLanguage: "Tilni tanlang",
  cookieTitle: "Cookie fayllari",
  cookieText: "Sayt yaxshiroq ishlashi uchun cookie fayllaridan foydalanamiz.",
  learnMore: "Batafsil",
  accept: "Qabul qilish",
  decline: "Rad etish",
  name: "Ismingiz",
  phone: "Telefon",
  send: "Yuborish",
  sent: "Rahmat! Tez orada qo‘ng‘iroq qilamiz.",
  sendError: "Yuborib bo‘lmadi. Yana urinib ko‘ring.",
};

const en: UiText = {
  close: "Close",
  cancel: "Cancel",
  confirm: "Confirm",
  optional: "optional",
  choose: "Choose…",
  search: "Search",
  nothingFound: "Nothing found",
  clear: "Clear",
  remove: "Remove",
  addTag: "Add…",
  selected: "Selected",
  copy: "Copy",
  copied: "Copied",
  share: "Share",
  linkCopied: "Link copied",
  showPassword: "Show password",
  hidePassword: "Hide password",
  increase: "Increase",
  decrease: "Decrease",
  digit: "Digit",
  chooseDate: "Choose a date",
  today: "Today",
  prevMonth: "Previous month",
  nextMonth: "Next month",
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  week: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
  breadcrumbs: "Breadcrumbs",
  pages: "Pages",
  prevPage: "Previous page",
  nextPage: "Next page",
  prevSlide: "Previous",
  nextSlide: "Next",
  slide: "Slide",
  dropFiles: "Drop files here or",
  pickFiles: "choose from your device",
  fileTooBig: "The file is too large",
  fileWrongType: "This file type is not accepted",
  rating: "Rating",
  language: "Language",
  chooseLanguage: "Choose your language",
  cookieTitle: "Cookies",
  cookieText: "We use cookies to make this site work better.",
  learnMore: "Learn more",
  accept: "Accept",
  decline: "Decline",
  name: "Your name",
  phone: "Phone",
  send: "Send",
  sent: "Thank you! We will call you back soon.",
  sendError: "Could not send. Please try again.",
};

export type UiLocale = "ru" | "uz" | "en";
const dict: Record<UiLocale, UiText> = { ru, uz, en };
const monthsGen = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];

const Ctx = React.createContext<UiLocale>("ru");

export function UiLocaleProvider({ locale, children }: { locale: UiLocale; children: React.ReactNode }) {
  return <Ctx.Provider value={locale}>{children}</Ctx.Provider>;
}
export const useUiLocale = () => React.useContext(Ctx);
export const useUiText = () => dict[React.useContext(Ctx)];

/** «20 декабря 2026», «2026-yil 20-dekabr», «December 20, 2026». */
export function formatDate(d: Date, locale: UiLocale = "ru") {
  const day = d.getDate();
  const year = d.getFullYear();
  if (locale === "uz") return `${year}-yil ${day}-${uz.months[d.getMonth()].toLowerCase()}`;
  if (locale === "en") return `${en.months[d.getMonth()]} ${day}, ${year}`;
  return `${day} ${monthsGen[d.getMonth()]} ${year}`;
}
