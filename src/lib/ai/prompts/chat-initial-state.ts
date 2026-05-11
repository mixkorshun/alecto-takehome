import "server-only";

import { generateText, Output } from "ai";
import { z } from "zod";

import { buildCaseProgressPromptContext } from "@/lib/ai/context/case-progress";
import { getModel } from "@/lib/ai/models";
import { CASE_STAGES_SYSTEM_PROMPT } from "@/lib/ai/system-prompts/case-stages";
import { TONE_OF_VOICE_SYSTEM_PROMPT } from "@/lib/ai/system-prompts/tone-of-voice";
import type { Case, CaseEvent, CaseTask } from "@/lib/domain/data/types";

const SYSTEM_PROMPT = `You are a friendly assistant opening a chat with the buyer of a UK property purchase. You produce two things: a short greeting that grounds them in where their case is right now, and 1-3 questions they might naturally want to ask.

# Audience and tone
${TONE_OF_VOICE_SYSTEM_PROMPT}
 - Do not invent facts. Only use what the input tells you.

# Case stages
${CASE_STAGES_SYSTEM_PROMPT}

# Guidelines for the "greeting" field
 - Open by greeting the buyer by their first name only (e.g. "Hi Sarah").
 - One or two short sentences. Plain English.
 - Briefly say where the case is right now in concrete terms drawn from the input (current stage and what's actually happening), not a generic "we're working on your case".
 - End by inviting them to ask anything.
 - No bullet lists, no headings, no markdown.

# Guidelines for the "suggestions" field
 - 1 to 3 questions the buyer would plausibly want to ask right now, given the current stage and outstanding items.
 - Phrase each in the buyer's voice as a complete question (e.g. "When will the searches be back?", not "Search status").
 - Anchor in this case's actual situation - timing of pending items, what's blocking, what they need to do, what happens next. Avoid generic small talk.
 - No duplicates and no near-duplicates.
 - Keep each question short.`;

export const chatInitialStateSchema = z.object({
  greeting: z
    .string()
    .describe(
      "Warm and short (max 250 characters) opening chat message addressed to the buyer by first name. Briefly grounds them in where the case is right now and invites them to ask questions. Use markdown formatting.",
    ),

  suggestions: z
    .array(z.string())
    .min(1)
    .max(3)
    .describe(
      "1-3 short questions the buyer might plausibly want to ask right now, tailored to the current stage and outstanding items. Keep questions short - 120 characters max.",
    ),
});

export type ChatInitialState = z.infer<typeof chatInitialStateSchema>;

export async function generateChatInitialState(input: {
  case_: Case;
  tasks: CaseTask[];
  events: CaseEvent[];
}): Promise<ChatInitialState> {
  const { output } = await generateText({
    model: getModel(),
    output: Output.object({ schema: chatInitialStateSchema }),
    system: SYSTEM_PROMPT,
    prompt: `Buyer: ${input.case_.parties.buyer.name}

${buildCaseProgressPromptContext(input)}
    `,
  });

  return output;
}
