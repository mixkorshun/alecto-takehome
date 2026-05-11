import { tool } from "ai";
import { z } from "zod";

import type { Case, CaseTask } from "@/lib/domain/data/types";
import { filterTasksForStage } from "@/lib/domain/utils/tasks";
import { truncate } from "@/lib/utils";

const TASK_STATUS = [
  "not_started",
  "in_progress",
  "in_review",
  "blocked",
  "completed",
] as const;

const SCOPE = ["current_stage", "all"] as const;

const taskSchema = z.object({
  id: z.string().describe("Internal task identifier (e.g. TASK-001)."),
  title: z.string().describe("Short human-readable task title."),
  status: z
    .enum(TASK_STATUS)
    .describe(
      "Task lifecycle status. 'in_review' means AI-produced work is awaiting human review by the firm.",
    ),
  category: z
    .string()
    .describe(
      "Task category, e.g. compliance, finance, searches, legal_review, enquiries, exchange_prep, exchange, completion, post_completion.",
    ),
  assigned_to: z
    .string()
    .describe(
      "Who owns the task. May be a person's name (including the buyer's own name when they need to act) or a firm/team identifier.",
    ),
  blocked_reason: z
    .string()
    .optional()
    .describe("Present only when status is 'blocked'. Free-text reason."),
  enquiries: z
    .object({
      total_raised: z.number().int(),
      resolved: z.number().int(),
      outstanding: z.number().int(),
      last_chased: z
        .string()
        .describe("ISO 8601 date the seller's side was last chased."),
    })
    .optional()
    .describe(
      "Present only on enquiry-tracking tasks. Counts of pre-contract enquiries raised with the seller's solicitor.",
    ),
  notes: z
    .string()
    .optional()
    .describe(
      "Free-text notes from the firm. Truncated to 400 characters; longer originals exist but are abbreviated here.",
    ),
});

const outputSchema = z.array(taskSchema);

function summarizeTask(task: CaseTask) {
  return {
    id: task.id,
    title: task.title,
    status: task.status,
    category: task.category,
    assigned_to: task.assigned_to,
    blocked_reason: task.blocked_reason,
    enquiries: task.enquiries,
    notes: task.notes ? truncate(task.notes, 400) : undefined,
  };
}

export function createLookupTasks({
  case_,
  tasks,
}: {
  case_: Case;
  tasks: CaseTask[];
}) {
  return tool({
    description:
      "Look up the work items (tasks) on the case. By default returns only the tasks for the CURRENT stage; pass scope='all' to see every task across the whole case. Optionally filter by status. Use when the buyer asks what's outstanding, what's blocking the case, what's in review, or what's been done.",
    inputSchema: z.object({
      scope: z
        .enum(SCOPE)
        .default("current_stage")
        .describe("Which tasks to include. Defaults to the current stage."),
      status: z
        .enum(TASK_STATUS)
        .optional()
        .describe("Optional filter by task status."),
    }),
    outputSchema,
    execute: async ({ scope, status }) => {
      const base =
        scope === "all"
          ? tasks
          : filterTasksForStage(tasks, case_.current_stage);
      const filtered = status ? base.filter((t) => t.status === status) : base;
      return filtered.map(summarizeTask);
    },
  });
}
