import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the event source. If it is ACTIVE, you have already created a matching event bus for
 * this event source, and that event bus is active. If it is PENDING, either you haven't yet created
 * a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a
 * matching event bus, but the event source has since been deleted.
 */
export const StateAmazonEventBridgeOperationsApi = {
  Pending: "PENDING",
  Active: "ACTIVE",
  Deleted: "DELETED",
} as const;
export type StateAmazonEventBridgeOperationsApi =
  | (typeof StateAmazonEventBridgeOperationsApi)[keyof typeof StateAmazonEventBridgeOperationsApi]
  | (string & {});

export const stateAmazonEventBridgeOperationsApiSchema: EnumSchema<StateAmazonEventBridgeOperationsApi> =
  s.enumOf<StateAmazonEventBridgeOperationsApi>(StateAmazonEventBridgeOperationsApi);
