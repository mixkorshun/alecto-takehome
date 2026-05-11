import type { ComponentPropsWithoutRef, ReactNode, Ref } from "react";

import { cn } from "@/lib/utils";

export interface WidgetProps extends ComponentPropsWithoutRef<"section"> {
  children: ReactNode;
}

export function Widget({ className, children, ...rest }: WidgetProps) {
  return (
    <section
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200",
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  );
}

export interface WidgetContentProps extends ComponentPropsWithoutRef<"div"> {
  ref?: Ref<HTMLDivElement>;
  children: ReactNode;
}

export function WidgetContent({
  className,
  children,
  ref,
  ...rest
}: WidgetContentProps) {
  return (
    <div ref={ref} className={cn("px-4 py-4", className)} {...rest}>
      {children}
    </div>
  );
}

export interface WidgetFooterProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
}

export function WidgetFooter({
  className,
  children,
  ...rest
}: WidgetFooterProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 border-t border-stone-200 bg-stone-50 px-4 py-3",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
