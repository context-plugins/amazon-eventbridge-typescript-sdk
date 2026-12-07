import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelReplayRequest = {
  /** The name of the replay to cancel. */
  replayName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelReplayRequestSchema: Schema<CancelReplayRequest> = s.object<CancelReplayRequest>(
  {
    replayName: s.string(),
    _keysMap: {
      replayName: "ReplayName",
    },
  },
  { additionalProperties: s.json() },
);
