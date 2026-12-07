import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonEventBridgeReplayApiSchema,
  type StateAmazonEventBridgeReplayApi,
} from "./state-amazon-event-bridge-replay-api.js";

export type CancelReplayResponse = {
  /** The ARN of the replay to cancel. */
  replayArn?: string;
  /** The current state of the replay. */
  state?: StateAmazonEventBridgeReplayApi;
  /** The reason that the replay is in the current state. */
  stateReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelReplayResponseSchema: Schema<CancelReplayResponse> = s.object<CancelReplayResponse>(
  {
    replayArn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonEventBridgeReplayApiSchema)),
    stateReason: s.optional(s.string()),
    _keysMap: {
      replayArn: "ReplayArn",
      state: "State",
      stateReason: "StateReason",
    },
  },
  { additionalProperties: s.json() },
);
