import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonEventBridgeOperationsApiSchema,
  type StateAmazonEventBridgeOperationsApi,
} from "./state-amazon-event-bridge-operations-api.js";

export type PartnerEventSourceAccount = {
  /** The Amazon Web Services account ID that the partner event source was offered to. */
  account?: string;
  /** The date and time the event source was created. */
  creationTime?: Date;
  /**
   * The date and time that the event source will expire, if the Amazon Web Services account doesn't
   * create a matching event bus for it.
   */
  expirationTime?: Date;
  /**
   * The state of the event source. If it is ACTIVE, you have already created a matching event bus
   * for this event source, and that event bus is active. If it is PENDING, either you haven't yet
   * created a matching event bus, or that event bus is deactivated. If it is DELETED, you have
   * created a matching event bus, but the event source has since been deleted.
   */
  state?: StateAmazonEventBridgeOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partnerEventSourceAccountSchema: Schema<PartnerEventSourceAccount> =
  s.object<PartnerEventSourceAccount>(
    {
      account: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      expirationTime: s.optional(s.dateTime()),
      state: s.optional(s.lazy(() => stateAmazonEventBridgeOperationsApiSchema)),
      _keysMap: {
        account: "Account",
        creationTime: "CreationTime",
        expirationTime: "ExpirationTime",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
