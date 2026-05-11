import "server-only";

import { createAnthropic } from "@ai-sdk/anthropic";
import { createOpenAI } from "@ai-sdk/openai";

import { env } from "@/env";
import { unreachable } from "@/lib/utils";

let model: ReturnType<typeof buildModel>;

export function getModel() {
  if (!model) {
    model = buildModel();
  }

  return model;
}

const buildModel = () => {
  switch (env.PROVIDER) {
    case "openai": {
      const openai = createOpenAI({
        apiKey: env.OPENAI_API_KEY,
      });
      return openai.languageModel("gpt-4o");
    }

    case "anthropic": {
      const anthropic = createAnthropic({ apiKey: env.ANTHROPIC_API_KEY });
      return anthropic.languageModel("claude-sonnet-4-6");
    }

    default:
      throw unreachable(env.PROVIDER);
  }
};
