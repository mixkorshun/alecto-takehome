import { tool } from "ai";
import { z } from "zod";

import type { Case, CaseEvent, CaseTask } from "@/lib/domain/data/types";
import { filterEventsForStage } from "@/lib/domain/utils/events";
import { filterTasksForStage } from "@/lib/domain/utils/tasks";

const SCOPE = ["current_stage", "all"] as const;

const eventSchema = z.object({
  timestamp: z.string().describe("ISO 8601 timestamp the event occurred."),
  type: z
    .string()
    .describe(
      "Event type, e.g. searches.ordered, search.result_received, enquiry.raised, enquiry.reply_received, enquiry.chased, document.requested, document.received, communication.sent, communication.received, milestone.reached.",
    ),
  description: z.string().describe("Human-readable summary of what happened."),
});

const outputSchema = z
  .array(eventSchema)
  .describe(
    "Events in chronological order (oldest first). The most recent event is the last element.",
  );

function summarizeEvent(event: CaseEvent) {
  return {
    timestamp: event.timestamp,
    type: event.type,
    description: event.description,
  };
}

export function createLookupRecentActivity({
  case_,
  tasks,
  events,
}: {
  case_: Case;
  tasks: CaseTask[];
  events: CaseEvent[];
}) {
  return tool({
    description:
      "Look up recent events on the case (searches ordered, replies received, enquiries raised, etc.). By default returns the most recent events for the CURRENT stage; pass scope='all' for events across every stage. Use when the buyer asks what's happened recently, whether the seller has responded, or for an update.",
    inputSchema: z.object({
      scope: z
        .enum(SCOPE)
        .default("current_stage")
        .describe("Which events to include. Defaults to the current stage."),
      limit: z
        .number()
        .int()
        .min(1)
        .max(50)
        .default(10)
        .describe("Max number of most-recent events to return."),
    }),
    outputSchema,
    execute: async ({ scope, limit }) => {
      let pool: CaseEvent[];
      if (scope === "all") {
        pool = events;
      } else {
        const stageTaskIds = new Set(
          filterTasksForStage(tasks, case_.current_stage).map((t) => t.id),
        );
        pool = filterEventsForStage(events, case_.current_stage, stageTaskIds);
      }
      return pool.slice(-limit).map(summarizeEvent);
    },
  });
}
