import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface ContainerProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
}

export function Container({ className, children, ...rest }: ContainerProps) {
  return (
    <div className={cn("mx-auto container px-6", className)} {...rest}>
      {children}
    </div>
  );
}
