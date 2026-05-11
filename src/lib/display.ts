import { unreachableWithDefault } from "@/lib/utils";
import type { Address, Status } from "@/types";

export function displayAddress(address: Address) {
  return [address.line1, address.line2, address.city, address.postcode]
    .filter(Boolean)
    .join(", ");
}

const dateTimeFormats = {
  datetime: {
    day: "numeric",
    month: "short",
    year: "numeric",

    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  },
} as const satisfies Record<string, Intl.DateTimeFormatOptions>;

export function displayDateTime(
  iso: string | Date,
  format: keyof typeof dateTimeFormats | Intl.DateTimeFormatOptions,
) {
  return new Date(iso).toLocaleString(
    "en-GB",
    typeof format === "string" ? dateTimeFormats[format] : format,
  );
}

export function displayCaseStatusLabel(status: Status) {
  switch (status) {
    case "in_progress":
      return "In progress";

    case "blocked":
      return "Blocked";

    case "action_required":
      return "Needs your input";

    default:
      return unreachableWithDefault(status, (status) => `[${status}]`);
  }
}

export function displayCaseStatusExplanationHeadline(status: Status) {
  switch (status) {
    case "in_progress":
      return "Where we are";

    case "blocked":
    case "action_required":
      return "What we're waiting on";

    default:
      return unreachableWithDefault(status, (status) => `[${status}]`);
  }
}

export function displayCaseStatusHelpText(status: Status) {
  switch (status) {
    case "in_progress":
      return "Nothing needed from you right now";

    case "blocked":
      return "We'll let you know when there's news";

    case "action_required":
      return "Your input needed to keep things moving";

    default:
      return unreachableWithDefault(status, (status) => `[${status}]`);
  }
}
