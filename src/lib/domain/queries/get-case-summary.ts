import "server-only";

import { loadCase } from "@/lib/domain/data/loaders";
import type { CaseSummary } from "@/types";

export async function getCaseSummary(): Promise<CaseSummary> {
  const case_ = await loadCase();

  return {
    id: case_.id,
    ref: case_.reference,
    propertyAddress: case_.property.address,
    conveyancer: {
      id: case_.parties.buyer_conveyancer.id,
      name: case_.parties.buyer_conveyancer.handler,
      company: case_.parties.buyer_conveyancer.firm,
      email: case_.parties.buyer_conveyancer.email,
      phone: case_.parties.buyer_conveyancer.phone,
    },
  };
}
