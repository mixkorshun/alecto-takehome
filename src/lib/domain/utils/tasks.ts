import type { CaseTask } from "@/lib/domain/data/types";
import type { CaseStage } from "@/types";

const STAGE_BY_TASK_CATEGORY: Record<string, CaseStage> = {
  compliance: "instruction",
  finance: "finance",
  searches: "checks",
  legal_review: "checks",
  enquiries: "checks",
  exchange_prep: "contracts",
  exchange: "contracts",
  completion: "handover",
  post_completion: "final_paperwork",
};

export function getStageFromTaskCategory(
  taskCategory: string,
): CaseStage | undefined {
  return STAGE_BY_TASK_CATEGORY[taskCategory];
}

export function filterTasksForStage(
  tasks: CaseTask[],
  stage: CaseStage,
): CaseTask[] {
  return tasks.filter(
    (task) => getStageFromTaskCategory(task.category) === stage,
  );
}
