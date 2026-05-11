import { CheckIcon } from "@phosphor-icons/react/ssr";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type StepperStepState = "done" | "current" | "action" | "todo";

export interface StepperProps extends ComponentPropsWithoutRef<"ol"> {
  children: ReactNode;
}

export function Stepper({ className, children, ...rest }: StepperProps) {
  return (
    <ol className={cn(className, "space-y-4")} {...rest}>
      {children}
    </ol>
  );
}

export interface StepperStepProps {
  state: StepperStepState;
  title: ReactNode;
  description?: ReactNode;
  isLast?: boolean;
}

export function StepperStep({
  state,
  title,
  description,
  isLast,
}: StepperStepProps) {
  return (
    <li className={"relative flex gap-x-4"}>
      {!isLast && (
        <span
          aria-hidden
          className={cn(
            "absolute left-3 top-8 -bottom-2 w-px -translate-x-1/2",
            {
              "bg-emerald-700": state === "done",
              "border-l border-dashed border-stone-300": state !== "done",
            },
          )}
        />
      )}

      <div className="relative z-10">
        <StepperNode state={state} />
      </div>

      <div className="space-y-0.5">
        <div className="flex items-center gap-2">
          <span
            className={cn("text-base leading-snug", {
              "font-medium text-stone-900": state === "done",
              "font-semibold text-stone-900":
                state === "current" || state === "action",
              "font-medium text-stone-900/60": state === "todo",
            })}
          >
            {title}
          </span>
        </div>

        {description && (
          <p
            className={cn("text-sm", {
              "text-stone-600": state !== "todo",
              "text-stone-600/60": state === "todo",
            })}
          >
            {description}
          </p>
        )}
      </div>
    </li>
  );
}

function StepperNode({ state }: { state: StepperStepState }) {
  return (
    <span
      className={cn("grid size-6 place-items-center rounded-full", {
        "bg-emerald-700 text-white": state === "done",
        "bg-white ring-2 ring-emerald-700": state === "current",
        "bg-white ring-2 ring-amber-600": state === "action",
        "bg-white ring-1 ring-stone-300": state === "todo",
      })}
    >
      {state === "done" && <CheckIcon weight="bold" className="size-3" />}
      {state === "current" && (
        <span className="size-2.5 rounded-full bg-emerald-700" />
      )}
      {state === "action" && (
        <span className="text-sm font-bold leading-none text-amber-700 select-none">
          !
        </span>
      )}
    </span>
  );
}
