import "server-only";

import { generateCaseProgressStatus } from "@/lib/ai/prompts/case-progress";
import { loadCurrentStageContext } from "@/lib/domain/utils/case";
import type { CaseProgress } from "@/types";

export async function getCaseProgress(): Promise<CaseProgress> {
  const ctx = await loadCurrentStageContext();
  const status = await generateCaseProgressStatus(ctx);

  return {
    stage: ctx.case_.current_stage,
    ...status,
    lastUpdatedAt: new Date(
      ctx.events.at(-1)?.timestamp ?? ctx.case_.created_at,
    ),
  };
}
