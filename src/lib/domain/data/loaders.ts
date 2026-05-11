import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";
import type {
  Case,
  CaseEvent,
  CaseEventsFile,
  CaseTask,
  CaseTasksFile,
} from "@/lib/domain/data/types";

const DATA_DIR = path.resolve(process.cwd(), "data");

export async function loadCase(): Promise<Case> {
  return JSON.parse(
    await readFile(path.join(DATA_DIR, "case.json"), "utf8"),
  ) as Case;
}

export async function loadCaseTasks(): Promise<CaseTask[]> {
  const data = JSON.parse(
    await readFile(path.join(DATA_DIR, "tasks.json"), "utf8"),
  ) as CaseTasksFile;
  return data.tasks;
}

export async function loadCaseEvents(): Promise<CaseEvent[]> {
  const data = JSON.parse(
    await readFile(path.join(DATA_DIR, "events.json"), "utf8"),
  ) as CaseEventsFile;
  return data.events;
}
