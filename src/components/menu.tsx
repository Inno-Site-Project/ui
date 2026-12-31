"use client";

import * as React from "react";
import { DropdownMenu as M, Tooltip as T, Popover as P } from "radix-ui";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

export const DropdownMenu = M.Root;
export const DropdownMenuTrigger = M.Trigger;
export const DropdownMenuGroup = M.Group;

export function DropdownMenuContent({ className, align = "end", sideOffset = 6, ...props }: React.ComponentProps<typeof M.Content>) {
  return (
    <M.Portal>
      <M.Content
        align={align}
        sideOffset={sideOffset}
        data-phone-sheet=""
        className={cn(
          "z-50 min-w-48 rounded-[22px] bg-popover p-2 text-sm font-semibold shadow-pop data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          className,
        )}
        {...props}
      />
    </M.Portal>
  );
}

export function DropdownMenuItem({
  className,
  danger,
  icon,
  shortcut,
  children,
  asChild,
  ...props
}: React.ComponentProps<typeof M.Item> & { danger?: boolean; icon?: React.ReactNode; shortcut?: string }) {
  const inner = (content: React.ReactNode) => (
    <>
      {icon}
      <span className="flex min-w-0 flex-1 items-center gap-2">{content}</span>
      {shortcut && <span className="text-xs text-muted-foreground">{shortcut}</span>}
    </>
  );
  // asChild: иконка и текст кладутся внутрь дочернего элемента (например, Link)
  const child = asChild && React.isValidElement<{ children?: React.ReactNode }>(children) ? children : null;
  return (
    <M.Item
      asChild={!!child}
      className={cn(
        "flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-surface [&_svg]:size-[18px] [&_svg]:shrink-0",
        danger && "text-danger data-[highlighted]:bg-danger-soft [&_svg]:text-danger",
        className,
      )}
      {...props}
    >
      {child ? React.cloneElement(child, undefined, inner(child.props.children)) : inner(children)}
    </M.Item>
  );
}

export function DropdownMenuLabel({ className, ...props }: React.ComponentProps<typeof M.Label>) {
  return <M.Label className={cn("px-3 py-1.5 text-xs font-semibold text-muted-foreground", className)} {...props} />;
}

export function DropdownMenuSeparator() {
  return <M.Separator className="mx-3 my-1.5 h-px bg-border" />;
}

/* Пункты с выбором и вложенное меню */
const choiceClass =
  "relative flex min-h-11 cursor-pointer items-center gap-2 rounded-md pr-3 pl-10 outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-surface";

export function DropdownMenuCheckboxItem({ className, children, ...props }: React.ComponentProps<typeof M.CheckboxItem>) {
  return (
    <M.CheckboxItem onSelect={(e) => e.preventDefault()} className={cn(choiceClass, className)} {...props}>
      <M.ItemIndicator className="absolute left-3">
        <Check className="size-4" />
      </M.ItemIndicator>
      {children}
    </M.CheckboxItem>
  );
}

export const DropdownMenuRadioGroup = M.RadioGroup;
export function DropdownMenuRadioItem({ className, children, ...props }: React.ComponentProps<typeof M.RadioItem>) {
  return (
    <M.RadioItem className={cn(choiceClass, className)} {...props}>
      <M.ItemIndicator className="absolute left-3">
        <Check className="size-4" />
      </M.ItemIndicator>
      {children}
    </M.RadioItem>
  );
}

export const DropdownMenuSub = M.Sub;
export function DropdownMenuSubTrigger({ className, icon, children, ...props }: React.ComponentProps<typeof M.SubTrigger> & { icon?: React.ReactNode }) {
  return (
    <M.SubTrigger
      className={cn(
        "flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-surface data-[state=open]:bg-surface [&_svg]:size-[18px] [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      {icon}
      <span className="flex-1">{children}</span>
      <ChevronRight />
    </M.SubTrigger>
  );
}
export function DropdownMenuSubContent({ className, ...props }: React.ComponentProps<typeof M.SubContent>) {
  return (
    <M.Portal>
      <M.SubContent
        sideOffset={6}
        className={cn("z-50 min-w-40 rounded-[22px] bg-popover p-2 text-sm font-semibold shadow-pop data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", className)}
        {...props}
      />
    </M.Portal>
  );
}

export const TooltipProvider = T.Provider;

export function Tooltip({ content, children, side = "top" }: { content: React.ReactNode; children: React.ReactNode; side?: "top" | "right" | "bottom" | "left" }) {
  return (
    <T.Root delayDuration={200}>
      <T.Trigger asChild>{children}</T.Trigger>
      <T.Portal>
        <T.Content side={side} sideOffset={6} className="z-[60] max-w-xs rounded-[10px] bg-foreground px-3 py-2 text-xs font-semibold text-background shadow-lg data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0">
          {content}
        </T.Content>
      </T.Portal>
    </T.Root>
  );
}

export const Popover = P.Root;
export const PopoverTrigger = P.Trigger;
export function PopoverContent({ className, align = "end", ...props }: React.ComponentProps<typeof P.Content>) {
  return (
    <P.Portal>
      <P.Content
        align={align}
        sideOffset={6}
        className={cn("z-50 w-80 rounded-[22px] bg-popover shadow-pop outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", className)}
        {...props}
      />
    </P.Portal>
  );
}
