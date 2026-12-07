import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePartnerEventSourceRequest = {
  /**
   * The name of the partner event source. This name must be unique and must be in the format
   * partner_name/event_namespace/event_name . The Amazon Web Services account that wants to use
   * this partner event source must create a partner event bus with a name that matches the name of
   * the partner event source.
   */
  name: string;
  /**
   * The Amazon Web Services account ID that is permitted to create a matching partner event bus for
   * this partner event source.
   */
  account: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPartnerEventSourceRequestSchema: Schema<CreatePartnerEventSourceRequest> =
  s.object<CreatePartnerEventSourceRequest>(
    {
      name: s.string(),
      account: s.string(),
      _keysMap: {
        name: "Name",
        account: "Account",
      },
    },
    { additionalProperties: s.json() },
  );
