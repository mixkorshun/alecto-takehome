import type { CaseStage } from "@/lib/domain/data/types";

const STAGES = [
  "instruction",
  "finance",
  "checks",
  "contracts",
  "handover",
  "final_paperwork",
] satisfies CaseStage[];

const DETAILS: Record<CaseStage, { label: string; description: string }> = {
  instruction: {
    label: "Onboarding",
    description: "Getting set up so we can act on your behalf.",
  },
  finance: {
    label: "Finance",
    description: "Getting your mortgage formally agreed.",
  },
  checks: {
    label: "Property checks",
    description:
      "We order searches from the local authorities, water company, and others, then raise any questions with the seller's solicitor based on what comes back.",
  },
  contracts: {
    label: "Contracts",
    description: "Getting you and seller legally committed.",
  },
  handover: {
    label: "Keys handover",
    description: "Completion day - the property becomes yours",
  },
  final_paperwork: {
    label: "Final paperwork",
    description:
      "Wrapping up after you've moved in: stamp duty return, HM Land Registry, etc.",
  },
};

export function getStageDetails(stage: CaseStage) {
  return DETAILS[stage];
}

export function getStages(): CaseStage[] {
  return [...STAGES];
}
