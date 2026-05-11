import { tool } from "ai";
import { z } from "zod";

import type { Case } from "@/lib/domain/data/types";

const lenderSchema = z.object({
  id: z.string().describe("Internal identifier for the lender record."),
  name: z.string().describe("Mortgage lender's name."),
  account_reference: z
    .string()
    .describe("Lender's reference for the mortgage account."),
  offer_amount: z
    .number()
    .describe("Agreed mortgage offer amount in GBP (pounds, not pence)."),
  offer_expiry: z
    .string()
    .describe(
      "ISO 8601 date the mortgage offer expires. After this date the offer is no longer valid and the buyer would need to reapply.",
    ),
});

const noMortgageSchema = z.object({
  status: z
    .literal("no mortgage on file")
    .describe(
      "Returned when this purchase is being made without a mortgage (cash buyer or unknown).",
    ),
});

const outputSchema = z.union([lenderSchema, noMortgageSchema]);

export function createLookupMortgage({ case_ }: { case_: Case }) {
  return tool({
    description:
      "Look up the buyer's mortgage: lender name, account reference, agreed offer amount, and the offer expiry date. Use when the buyer asks about their mortgage, lender, offer expiry, or whether the offer is still valid.",
    inputSchema: z.object({}),
    outputSchema,
    execute: async () => {
      const lender = case_.parties.mortgage_lender;
      if (!lender) {
        return { status: "no mortgage on file" as const };
      }
      return lender;
    },
  });
}
