import { convertToModelMessages, type UIMessage } from "ai";

import { createChatAgent } from "@/lib/ai/agents/chat";
import {
  loadCase,
  loadCaseEvents,
  loadCaseTasks,
} from "@/lib/domain/data/loaders";

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const [case_, tasks, events] = await Promise.all([
    loadCase(),
    loadCaseTasks(),
    loadCaseEvents(),
  ]);

  const agent = createChatAgent({ case_, tasks, events });
  const result = agent.respond(await convertToModelMessages(messages));

  return result.toUIMessageStreamResponse();
}
