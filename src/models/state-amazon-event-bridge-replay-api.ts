import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the replay. */
export const StateAmazonEventBridgeReplayApi = {
  Starting: "STARTING",
  Running: "RUNNING",
  Cancelling: "CANCELLING",
  Completed: "COMPLETED",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
} as const;
export type StateAmazonEventBridgeReplayApi =
  | (typeof StateAmazonEventBridgeReplayApi)[keyof typeof StateAmazonEventBridgeReplayApi]
  | (string & {});

export const stateAmazonEventBridgeReplayApiSchema: EnumSchema<StateAmazonEventBridgeReplayApi> =
  s.enumOf<StateAmazonEventBridgeReplayApi>(StateAmazonEventBridgeReplayApi);
