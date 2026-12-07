import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVariantOgvheiSchema, type StateVariantOgvhei } from "./state-variant-ogvhei.js";

export type StartReplayResponse = {
  /** The ARN of the replay. */
  replayArn?: string;
  /** The state of the replay. */
  state?: StateVariantOgvhei;
  /** The reason that the replay is in the state. */
  stateReason?: string;
  /** The time at which the replay started. */
  replayStartTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReplayResponseSchema: Schema<StartReplayResponse> = s.object<StartReplayResponse>(
  {
    replayArn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateVariantOgvheiSchema)),
    stateReason: s.optional(s.string()),
    replayStartTime: s.optional(s.dateTime()),
    _keysMap: {
      replayArn: "ReplayArn",
      state: "State",
      stateReason: "StateReason",
      replayStartTime: "ReplayStartTime",
    },
  },
  { additionalProperties: s.json() },
);
