import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePartnerEventSourceRequest = {
  /** The name of the event source to delete. */
  name: string;
  /**
   * The Amazon Web Services account ID of the Amazon Web Services customer that the event source
   * was created for.
   */
  account: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePartnerEventSourceRequestSchema: Schema<DeletePartnerEventSourceRequest> =
  s.object<DeletePartnerEventSourceRequest>(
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
