import "server-only";

// --- common types

export interface Buyer {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: "individual" | "company" | "trust";
}

export interface Seller {
  id: string;
  name: string;
  solicitor: Solicitor;
}

export interface Solicitor {
  firm: string;
  contact: string;
  email: string;
  phone: string;
  reference: string;
}

export interface Conveyancer {
  id: string;
  firm: string;
  handler: string;
  email: string;
  phone: string;
  reference: string;
}

export interface MortgageLender {
  id: string;
  name: string;
  account_reference: string;
  offer_amount: number;
  offer_expiry: string; // ISO 8601
}

export interface EstateAgent {
  id: string;
  firm: string;
  contact: string;
  phone: string;
  email: string;
}

export interface Address {
  line1: string;
  line2: string;
  city: string;
  county: string;
  postcode: string;
}

// --- case.json --------------------------------------------------------------

export type CaseStage =
  | "instruction"
  | "finance"
  | "checks"
  | "contracts"
  | "handover"
  | "final_paperwork";

export interface Property {
  address: Address;
  type:
    | "detached"
    | "semi_detached"
    | "terraced"
    | "flat"
    | "bungalow"
    | string;
  tenure: "freehold" | "leasehold" | "commonhold";
  bedrooms: number;
  price: number;
  epc_rating: string; // e.g. "A" - "G"
  council_tax_band: string; // e.g. "A" - "H"
  title_number: string;
}

export interface Case {
  id: string; // e.g. "CASE-2024-0847"
  reference: string; // firm's internal reference
  type: "purchase" | "sale" | "remortgage" | "transfer";
  status: "in_progress" | "completed" | "on_hold" | "cancelled";
  created_at: string; // ISO 8601
  target_completion_date: string; // ISO 8601
  estimated_exchange_date: string; // ISO 8601
  current_stage: CaseStage;

  priority: "low" | "normal" | "high" | "urgent";

  property: Property;

  parties: {
    buyer: Buyer;
    seller: Seller;
    buyer_conveyancer: Conveyancer;
    mortgage_lender?: MortgageLender;
    estate_agent?: EstateAgent;
  };

  financials: {
    purchase_price: number;
    mortgage_amount: number;
    deposit: number;
    stamp_duty: number;
    legal_fees_estimate: number;
    search_fees_estimate: number;
    land_registry_fee: number;
    total_estimated_cost: number;
  };
}

// --- tasks.json -------------------------------------------------------------

export interface CaseTasksFile {
  tasks: CaseTask[];
}

export interface CaseTask {
  id: string; // e.g. "TASK-001"
  case_id: string;
  title: string;
  description: string;
  category: string; // e.g. "compliance", "finance", "searches", "legal_review", "enquiries", "exchange_prep", "exchange", "completion", "post_completion"
  status: TaskStatus;
  assigned_to: string;
  created_at: string; // ISO 8601
  started_at: string | null;
  completed_at: string | null;
  dependencies: string[]; // task IDs that must complete before this task can start
  notes: string;
  blocked_reason?: string; // present when status is "blocked"
  enquiries?: EnquiryTracker; // present on enquiry-type tasks
}

export type TaskStatus =
  | "not_started"
  | "in_progress"
  | "in_review" // awaiting human review of AI-produced work
  | "blocked"
  | "completed";

export interface EnquiryTracker {
  total_raised: number;
  resolved: number;
  outstanding: number;
  last_chased: string; // ISO 8601
}

// --- events.json ------------------------------------------------------------

export interface CaseEventsFile {
  events: CaseEvent[];
}

export interface CaseEvent {
  id: string; // e.g. "EVT-001"
  case_id: string;
  type: EventType;
  timestamp: string; // ISO 8601, events are ordered chronologically
  actor: Actor;
  payload: Record<string, unknown>; // structure varies by event type
  description: string; // human-readable summary of what happened
}

export type Actor = "system" | "ai_assistant" | string;

// Event types observed in the data. This is not an exhaustive list; a real
// system would emit many more.
export type EventType =
  | "case.created"
  | "task.status_changed"
  | "document.requested"
  | "document.received"
  | "compliance.check_completed"
  | "milestone.reached"
  | "searches.ordered"
  | "search.result_received"
  | "enquiry.raised"
  | "enquiry.reply_received"
  | "enquiry.chased"
  | "communication.sent"
  | "communication.received"
  | "internal.note"
  | "ai.analysis_completed"
  | "ai.draft_produced"
  | "ai.draft_reviewed";
