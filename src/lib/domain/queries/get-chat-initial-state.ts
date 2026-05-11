import "server-only";

import type { UIMessage } from "ai";
import { generateChatInitialState } from "@/lib/ai/prompts/chat-initial-state";
import { loadCurrentStageContext } from "@/lib/domain/utils/case";

export async function getChatInitialState(): Promise<{
  initialMessages: UIMessage[];
  suggestions: string[];
}> {
  const ctx = await loadCurrentStageContext();
  const { greeting, suggestions } = await generateChatInitialState(ctx);

  return {
    initialMessages: [
      {
        id: "intro",
        role: "assistant",
        parts: [{ type: "text", text: greeting }],
      },
    ],
    suggestions,
  };
}
