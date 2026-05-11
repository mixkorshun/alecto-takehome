import type { CaseEvent, EventType } from "@/lib/domain/data/types";
import type { CaseStage } from "@/types";

const EVENT_TYPE_TO_STAGE: Partial<Record<EventType, CaseStage>> = {
  "case.created": "instruction",
  "compliance.check_completed": "instruction",
  "searches.ordered": "checks",
  "search.result_received": "checks",
  "enquiry.raised": "checks",
  "enquiry.reply_received": "checks",
  "enquiry.chased": "checks",
};

const INTERNAL_EVENTS = new Set<string>([
  "internal.note",
  "ai.draft_reviewed",
  "ai.draft_produced",
  "ai.analysis_completed",
]);

export function lookupEventTaskId(event: CaseEvent): string | undefined {
  const taskId = event.payload?.task_id;
  return typeof taskId === "string" ? taskId : undefined;
}

export function isInternalEvent(event: CaseEvent) {
  return INTERNAL_EVENTS.has(event.type);
}

export function lookupStageByEventType(
  eventType: EventType,
): CaseStage | undefined {
  return EVENT_TYPE_TO_STAGE[eventType];
}

export function filterEventsForStage(
  events: CaseEvent[],
  stage: CaseStage,
  stageTaskIds: ReadonlySet<string>,
): CaseEvent[] {
  return events.filter((event) => {
    if (isInternalEvent(event)) {
      return false;
    }

    if (lookupStageByEventType(event.type) === stage) {
      return true;
    }

    const taskId = lookupEventTaskId(event);
    return taskId !== undefined && stageTaskIds.has(taskId);
  });
}
