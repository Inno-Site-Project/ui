"use client";

import * as React from "react";
import Base from "next/link";
import { LinkProvider } from "./components/link";

/** Ссылка внутри продукта. Страница догружается, когда на ссылку навели или нажали, а не для всех ссылок экрана сразу. */
export function NextLink({ prefetch, onPointerEnter, onFocus, onTouchStart, ...props }: React.ComponentProps<typeof Base>) {
  const [near, setNear] = React.useState(false);
  return (
    <Base
      {...props}
      prefetch={prefetch ?? near}
      onPointerEnter={(e) => {
        setNear(true);
        onPointerEnter?.(e);
      }}
      onFocus={(e) => {
        setNear(true);
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        setNear(true);
        onTouchStart?.(e);
      }}
    />
  );
}

/** Все ссылки внутри компонентов библиотеки переходят по страницам Next.js без перезагрузки. */
export function NextLinkProvider({ children }: { children: React.ReactNode }) {
  return <LinkProvider component={NextLink}>{children}</LinkProvider>;
}
