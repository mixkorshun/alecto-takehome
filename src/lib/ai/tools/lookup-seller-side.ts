import { tool } from "ai";
import { z } from "zod";

import type { Case } from "@/lib/domain/data/types";

const outputSchema = z.object({
  seller: z
    .object({
      id: z.string().describe("Internal identifier for the seller party."),
      name: z.string().describe("Seller's full name."),
    })
    .describe("The party selling the property."),
  solicitor: z
    .object({
      firm: z
        .string()
        .describe("Name of the solicitors' firm acting for the seller."),
      contact: z
        .string()
        .describe(
          "Name of the individual handling the matter at the seller's firm.",
        ),
      email: z.string().describe("Solicitor's email address."),
      phone: z.string().describe("Solicitor's phone number."),
      reference: z
        .string()
        .describe("The seller's solicitors' own reference for this matter."),
    })
    .describe(
      "Solicitor acting for the seller (the firm on the other side of the transaction).",
    ),
});

export function createLookupSellerSide({ case_ }: { case_: Case }) {
  return tool({
    description:
      "Look up the seller and the seller's solicitor: seller's name and the firm/contact/email/phone/reference of the solicitor acting for them. Use when the buyer asks who's on the other side, who the seller is, or how to contact the seller's side.",
    inputSchema: z.object({}),
    outputSchema,
    execute: async () => ({
      seller: {
        id: case_.parties.seller.id,
        name: case_.parties.seller.name,
      },
      solicitor: case_.parties.seller.solicitor,
    }),
  });
}
