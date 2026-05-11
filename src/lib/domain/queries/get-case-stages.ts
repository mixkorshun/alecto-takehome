import "server-only";

import { getStageDetails, getStages } from "@/lib/domain/utils/stages";

export function getCaseStages() {
  const stages = getStages();

  return stages.map((stage) => {
    const details = getStageDetails(stage);
    return {
      stage,
      details,
    };
  });
}
