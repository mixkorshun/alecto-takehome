import {
  CaretRightIcon,
  CheckIcon,
  ExclamationMarkIcon,
} from "@phosphor-icons/react/ssr";

import { Widget, WidgetContent, WidgetFooter } from "@/components/ui/widget";
import {
  displayCaseStatusExplanationHeadline,
  displayCaseStatusHelpText,
  displayCaseStatusLabel,
  displayDateTime,
} from "@/lib/display";
import { cn } from "@/lib/utils";
import type { CaseProgress } from "@/types";

export interface CaseStatusProps {
  caseProgress: CaseProgress;
  className?: string;
}

export function CaseStatus({ caseProgress, className }: CaseStatusProps) {
  const { status, statusHeadline, statusDetails, lastUpdatedAt } = caseProgress;

  const isInProgress = status === "in_progress";
  const isActionRequired = status === "action_required";

  return (
    <Widget className={className}>
      <WidgetContent className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative inline-flex">
              <span
                className={cn("size-2 rounded-full", {
                  "bg-emerald-700": status === "in_progress",
                  "bg-amber-700":
                    status === "blocked" || status === "action_required",
                })}
              />
              <span
                aria-hidden
                className={cn(
                  "absolute inset-0 size-2 rounded-full blur-[1px]",
                  {
                    "bg-emerald-700/30": status === "in_progress",
                    "bg-amber-700/30":
                      status === "blocked" || status === "action_required",
                  },
                )}
              />
            </span>
            <span
              className={cn("text-xs font-medium uppercase tracking-widest", {
                "text-emerald-700": status === "in_progress",
                "text-amber-700":
                  status === "blocked" || status === "action_required",
              })}
            >
              {displayCaseStatusLabel(status)}
            </span>
          </div>

          <div className="font-mono text-xs text-stone-500">
            Updated {displayDateTime(lastUpdatedAt, "datetime")}
          </div>
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-stone-900">
          {statusHeadline}
        </h3>

        <div
          className={cn("mt-4 border-l-2 pl-4", {
            "border-stone-200": status === "in_progress",
            "border-amber-300":
              status === "action_required" || status === "blocked",
          })}
        >
          <div
            className={cn(
              "mb-1 text-xs font-semibold uppercase tracking-widest",
              {
                "text-stone-500": status === "in_progress",
                "text-amber-700":
                  status === "action_required" || status === "blocked",
              },
            )}
          >
            {displayCaseStatusExplanationHeadline(status)}
          </div>

          <p className="text-sm text-stone-700">{statusDetails}</p>
        </div>
      </WidgetContent>

      <WidgetFooter
        className={cn({
          "border-amber-200 bg-amber-50 text-amber-700": isActionRequired,
        })}
      >
        <div className="flex items-center gap-2 text-sm">
          {isInProgress && (
            <div className="grid size-4 place-items-center rounded-full bg-emerald-700 text-white">
              <CheckIcon weight="bold" className="size-3" />
            </div>
          )}

          {(status === "action_required" || status === "blocked") && (
            <div className="grid size-4 place-items-center rounded-full bg-amber-300 text-amber-700">
              <ExclamationMarkIcon weight="bold" className="size-3" />
            </div>
          )}

          <span>{displayCaseStatusHelpText(status)}</span>
        </div>

        {isActionRequired && (
          <button
            type="button"
            className="cursor-pointer inline-flex items-center gap-1 rounded-full bg-amber-600 px-3 py-1 text-xs font-medium text-white transition  hover:bg-amber-700 active:translate-y-px"
          >
            Review now
            <CaretRightIcon className="size-3" />
          </button>
        )}
      </WidgetFooter>
    </Widget>
  );
}
