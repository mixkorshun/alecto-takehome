import "server-only";

import { generateText, Output } from "ai";
import { z } from "zod";

import { buildCaseProgressPromptContext } from "@/lib/ai/context/case-progress";
import { getModel } from "@/lib/ai/models";
import { CASE_STAGES_SYSTEM_PROMPT } from "@/lib/ai/system-prompts/case-stages";
import type { Case, CaseEvent, CaseTask } from "@/lib/domain/data/types";

const SYSTEM_PROMPT = `You are a friendly assistant explaining the progress of a UK property purchase to the buyer.

# Audience and tone
 - Audience is the buyer, a layperson. Address them in second person.
 - No legal jargon. Paraphrase technical terms (e.g. "pre-contract enquiries" -> "questions for the seller's solicitor"; "report on title" -> "confirm the property is good security for your mortgage").
 - Be warm and factual, never alarmist. Don't add urgency words like "URGENT" or "ACTION REQUIRED".
 - Do not invent facts. Only use what the input tells you.

# Case stages
${CASE_STAGES_SYSTEM_PROMPT}

# Guidelines for the "statusHeadline" field
 - A few words summarising the situation right now ("Waiting on the seller's solicitor", "Searches all back", "Almost ready to exchange").
 - Concrete about who is doing what next when that's natural.
 - No jargon. No urgency words.

# Guidelines for the "status" field
 - "in_progress" (default): the case is moving forward normally and nothing is required from the buyer right now.
 - "blocked": there is clear evidence a third party (seller's solicitor, lender, search provider, etc.) is holding things up beyond the usual wait. Don't use this just because something is in flight.
 - "action_required": the buyer themselves needs to do something concrete - sign, pay, review, or send information. Don't use this for things other parties owe.

# Guidelines for the "statusDetails" field
 - 1-3 short sentences, under 200 characters total, explaining the current situation in plain English.
 - Don't restate the headline word-for-word, but it's fine to expand on it.
 - It's okay - and often helpful - to mention one specific concrete thing here: an item the seller still owes, a recent milestone, or what the buyer needs to do next.
 - No jargon, no urgency words.`;

export const caseProgressStatusSchema = z.object({
  statusHeadline: z
    .string()
    .min(1)
    .describe("Very short, plain-English headline addressed to the buyer."),

  status: z
    .enum(["in_progress", "blocked", "action_required"])
    .describe(
      "Overall status: in_progress (moving normally), blocked (held up by a third party), or action_required (buyer needs to do something).",
    ),

  statusDetails: z
    .string()
    .min(1)
    .describe(
      "1-3 short sentences in plain English explaining the current situation. Under 200 characters total.",
    ),
});

export type CaseProgressStatus = z.infer<typeof caseProgressStatusSchema>;

export async function generateCaseProgressStatus(input: {
  case_: Case;
  tasks: CaseTask[];
  events: CaseEvent[];
}): Promise<CaseProgressStatus> {
  const { output } = await generateText({
    model: getModel(),
    output: Output.object({ schema: caseProgressStatusSchema }),
    system: SYSTEM_PROMPT,
    prompt: buildCaseProgressPromptContext(input),
  });

  return output;
}
