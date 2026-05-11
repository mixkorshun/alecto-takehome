import type { Address, CaseStage } from "@/lib/domain/data/types";

export type CaseSummary = {
  id: string;
  ref: string;
  propertyAddress: Address;
  conveyancer: Conveyancer;
};

export type Status = "in_progress" | "blocked" | "action_required";

export type CaseProgress = {
  stage: CaseStage;
  status: Status;
  statusHeadline: string;
  statusDetails: string;
  lastUpdatedAt: Date;
};

export type Conveyancer = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
};

export type { CaseStage, Address };
