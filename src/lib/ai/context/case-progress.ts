import type { Case, CaseEvent, CaseTask } from "@/lib/domain/data/types";
import { addTextPrefix } from "@/lib/utils";
import { formatCaseStage, formatEvent, formatTask } from "./formatters";

export function buildCaseProgressPromptContext({
  case_,
  tasks,
  events,
}: {
  case_: Case;
  tasks: CaseTask[];
  events: CaseEvent[];
}): string {
  const stage = case_.current_stage;

  return [
    `Buyer: ${case_.parties.buyer.name}`,
    "",
    `Current stage: ${formatCaseStage(stage)} (${stage})`,
    "",

    `Tasks at this stage:`,
    tasks.length
      ? tasks
          .map(formatTask)
          .map((line) => addTextPrefix(line, " - "))
          .join("\n")
      : "(none)",
    "",

    `Recent events at this stage (from oldest to newest):`,
    events.length
      ? events
          .slice(-15)
          .map(formatEvent)
          .map((line) => addTextPrefix(line, " - "))
          .join("\n")
      : "(none)",
  ].join("\n");
}
