"use client";

import * as React from "react";
import { Accordion as A } from "radix-ui";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";

/* ---------- Аккордеон (вопросы и ответы, свёрнутые разделы) ----------
   <Accordion type="single" collapsible defaultValue="a">
     <AccordionItem value="a" title="Вопрос">Ответ</AccordionItem>
   </Accordion> */

export function Accordion({ className, ...props }: React.ComponentProps<typeof A.Root>) {
  return <A.Root className={cn("divide-y divide-border overflow-hidden rounded-2xl bg-card", className)} {...props} />;
}

export function AccordionItem({
  value,
  title,
  icon,
  disabled,
  className,
  children,
}: {
  value: string;
  title: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <A.Item value={value} disabled={disabled} className={className}>
      <A.Header className="m-0">
        <A.Trigger className="group flex w-full cursor-pointer items-center gap-3 px-7 py-4 text-left text-base font-semibold outline-none hover:bg-surface focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50">
          {icon && <span className="shrink-0 text-muted-foreground [&_svg]:size-5">{icon}</span>}
          <span className="min-w-0 flex-1">{title}</span>
          <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
        </A.Trigger>
      </A.Header>
      <A.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <div className="px-7 pb-5 text-sm text-foreground-2">{children}</div>
      </A.Content>
    </A.Item>
  );
}
