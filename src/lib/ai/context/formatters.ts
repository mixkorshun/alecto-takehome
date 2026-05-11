import type {
  Case,
  CaseEvent,
  CaseTask,
  Conveyancer,
  Property,
} from "@/lib/domain/data/types";
import { truncate } from "@/lib/utils";
import type { CaseStage } from "@/types";

const STAGE_LABELS: Record<CaseStage, string> = {
  instruction: "Onboarding",
  finance: "Finance",
  checks: "Property checks",
  contracts: "Contracts",
  handover: "Keys handover",
  final_paperwork: "Final paperwork",
};

const formatMoney = (amount: number, _currency: "GBP") =>
  `£${amount.toLocaleString("en-GB")}`;

export function formatCaseStage(stage: CaseStage): string {
  return STAGE_LABELS[stage];
}

export function formatCaseSummary(case_: Case): string {
  return [
    `Reference: ${case_.reference}`,
    `Stage: ${formatCaseStage(case_.current_stage)} (${case_.current_stage})`,
    `Created: ${case_.created_at}`,
    `Estimated exchange: ${case_.estimated_exchange_date}`,
    `Target completion: ${case_.target_completion_date}`,
  ].join("\n");
}

export function formatCaseProperty(property: Property): string {
  const address = property.address;
  const addressLine = [
    address.line1,
    address.line2,
    address.city,
    address.county,
    address.postcode,
  ]
    .filter(Boolean)
    .join(", ");

  return [
    `Address: ${addressLine}`,
    `Type: ${property.type}, ${property.bedrooms} bed`,
    `Tenure: ${property.tenure}`,
    `Listed price: ${formatMoney(property.price, "GBP")}`,
    `EPC rating: ${property.epc_rating}`,
    `Council tax band: ${property.council_tax_band}`,
  ].join("\n");
}

export function formatConveyancer(conveyancer: Conveyancer): string {
  return [
    `Name: ${conveyancer.handler}`,
    `Email: ${conveyancer.email}`,
    `Phone: ${conveyancer.phone}`,
  ].join("\n");
}

export function formatTask(task: CaseTask): string {
  const enquiries = task.enquiries;

  return [
    `[${task.id}] ${task.title} — status: ${task.status}`,

    task.blocked_reason ? `blocked: ${task.blocked_reason}` : [],

    enquiries
      ? `questions: ${enquiries.resolved}/${enquiries.total_raised} resolved, ${enquiries.outstanding} outstanding (last chased ${enquiries.last_chased})`
      : [],

    task.notes ? `notes: ${truncate(task.notes, 400)}` : [],
  ]
    .flat()
    .join("\n");
}

export function formatEvent(event: CaseEvent): string {
  return `${event.timestamp} [${event.type}] ${event.description}`;
}
