"use client";

import * as React from "react";

/** Ссылка роутера приложения: next/link, Link из react-router и подобные. Адрес приходит в href. */
export type LinkComponent = React.ElementType;

export type LinkProps = React.ComponentProps<"a"> & {
  href: string;
  /** Для роутера приложения. Обычной ссылке эти три не нужны, и до разметки они не доходят. */
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
};

const Ctx = React.createContext<LinkComponent | null>(null);

/**
 * Чем компоненты библиотеки рисуют внутренние ссылки. Без провайдера это обычный <a>.
 * Для Next.js есть готовый NextLinkProvider в «@innomart/ui/next».
 */
export function LinkProvider({ component, children }: { component: LinkComponent; children: React.ReactNode }) {
  return <Ctx.Provider value={component}>{children}</Ctx.Provider>;
}

export function Link({ prefetch, replace, scroll, ...props }: LinkProps) {
  const Router = React.useContext(Ctx);
  if (!Router) return <a {...props} />;
  const routing = Object.fromEntries(Object.entries({ prefetch, replace, scroll }).filter(([, v]) => v !== undefined));
  return <Router {...props} {...routing} />;
}
