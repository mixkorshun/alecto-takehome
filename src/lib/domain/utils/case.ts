import "server-only";

import {
  loadCase,
  loadCaseEvents,
  loadCaseTasks,
} from "@/lib/domain/data/loaders";
import type { Case, CaseEvent, CaseTask } from "@/lib/domain/data/types";
import { filterEventsForStage } from "./events";
import { filterTasksForStage } from "./tasks";

export async function loadCurrentStageContext(): Promise<{
  case_: Case;
  tasks: CaseTask[];
  events: CaseEvent[];
}> {
  const [case_, allTasks, allEvents] = await Promise.all([
    loadCase(),
    loadCaseTasks(),
    loadCaseEvents(),
  ]);

  const stage = case_.current_stage;
  const tasks = filterTasksForStage(allTasks, stage);
  const taskIds = new Set(tasks.map((task) => task.id));
  const events = filterEventsForStage(allEvents, stage, taskIds);

  return { case_, tasks, events };
}
