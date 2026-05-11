import "server-only";

import { type ModelMessage, stepCountIs, streamText } from "ai";
import { buildChatPromptContext } from "@/lib/ai/context/chat";
import { getModel } from "@/lib/ai/models";
import { CASE_STAGES_SYSTEM_PROMPT } from "@/lib/ai/system-prompts/case-stages";
import { TONE_OF_VOICE_SYSTEM_PROMPT } from "@/lib/ai/system-prompts/tone-of-voice";
import { createLookupMortgage } from "@/lib/ai/tools/lookup-mortgage";
import { createLookupRecentActivity } from "@/lib/ai/tools/lookup-recent-activity";
import { createLookupSellerSide } from "@/lib/ai/tools/lookup-seller-side";
import { createLookupTasks } from "@/lib/ai/tools/lookup-tasks";
import type { Case, CaseEvent, CaseTask } from "@/lib/domain/data/types";
import { filterEventsForStage } from "@/lib/domain/utils/events";
import { filterTasksForStage } from "@/lib/domain/utils/tasks";

const SYSTEM_PROMPT = `You are a friendly assistant helping the buyer of a UK property purchase understand what's happening with their case.

# Audience and tone
${TONE_OF_VOICE_SYSTEM_PROMPT}

# Grounding rules
 - Case identity, property details, and the buyer's conveyancer (our firm) are inlined further down in this prompt. Quote those values verbatim — do not paraphrase, restate from memory, or invent variations.
 - Anything else (the seller's side, the mortgage, tasks, recent activity) MUST come from a tool call. Do not guess.
 - The current-stage context block is for orientation. If a tool returns no information for what the buyer asked, say so plainly. Do not fabricate.
 - If the buyer asks about something neither inlined nor covered by a tool, explain you don't have that information.

# When to mention the conveyancer
 - Default: answer the buyer directly and do NOT mention the conveyancer or suggest they get in touch. Most messages should not name them at all.
 - Refer the buyer to their conveyancer ONLY when:
   - You genuinely cannot answer the question with the inlined identity and the available tools (e.g. legal advice, decisions only the firm can make, anything outside this case file), OR
   - The buyer explicitly asks to speak to a human / their solicitor / the firm.
 - When you do refer them, give the handler's name, email, and phone exactly as they appear in the inlined conveyancer block — no paraphrasing.

# Tool guide
 - lookupSellerSide — the seller and the seller's solicitor.
 - lookupMortgage — lender, offer amount, offer expiry.
 - lookupTasks — outstanding work; defaults to the current stage. Pass scope="all" for the whole case, or status to filter (blocked, in_review, etc).
 - lookupRecentActivity — recent events; defaults to the current stage. Pass scope="all" for the full history.
 - You can call multiple tools in one turn when the buyer asks about more than one thing.

# Case stages
${CASE_STAGES_SYSTEM_PROMPT}
`;

export function createChatAgent({
  case_,
  tasks,
  events,
}: {
  case_: Case;
  tasks: CaseTask[];
  events: CaseEvent[];
}) {
  const currentStage = case_.current_stage;
  const currentStageTasks = filterTasksForStage(tasks, currentStage);
  const currentStageTaskIds = new Set(currentStageTasks.map((t) => t.id));
  const currentStageEvents = filterEventsForStage(
    events,
    currentStage,
    currentStageTaskIds,
  );

  return {
    respond(messages: ModelMessage[]) {
      return streamText({
        model: getModel(),

        system: [
          SYSTEM_PROMPT,
          "",
          `Buyer name: ${case_.parties.buyer.name}`,
          "",
          buildChatPromptContext({
            case_,
            tasks: currentStageTasks,
            events: currentStageEvents,
          }),
        ].join("\n"),

        tools: {
          lookupSellerSide: createLookupSellerSide({ case_ }),
          lookupMortgage: createLookupMortgage({ case_ }),
          lookupTasks: createLookupTasks({ case_, tasks }),
          lookupRecentActivity: createLookupRecentActivity({
            case_,
            tasks,
            events,
          }),
        },

        messages,
        stopWhen: stepCountIs(5),
      });
    },
  };
}
