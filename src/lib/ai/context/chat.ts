import {
  formatCaseProperty,
  formatCaseSummary,
  formatConveyancer,
  formatEvent,
  formatTask,
} from "@/lib/ai/context/formatters";
import type { Case, CaseEvent, CaseTask } from "@/lib/domain/data/types";
import { addTextPrefix } from "@/lib/utils";

export function buildChatPromptContext({
  case_,
  tasks,
  events,
}: {
  case_: Case;
  tasks: CaseTask[];
  events: CaseEvent[];
}): string {
  return [
    "# Case summary",
    formatCaseSummary(case_),
    "",

    `### Tasks at the current stage:`,
    tasks.length
      ? tasks
          .map(formatTask)
          .map((line) => addTextPrefix(line, " - "))
          .join("\n")
      : "(none)",
    "",

    `### Recent events at the current stage (from oldest to newest):`,
    events.length
      ? events
          .slice(-15)
          .map(formatEvent)
          .map((line) => addTextPrefix(line, " - "))
          .join("\n")
      : "(none)",
    "",

    "# Property",
    formatCaseProperty(case_.property),
    "",

    "# Buyer's conveyancer",
    formatConveyancer(case_.parties.buyer_conveyancer),
  ].join("\n");
}
