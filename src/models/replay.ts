import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonEventBridgeReplayApiSchema,
  type StateAmazonEventBridgeReplayApi,
} from "./state-amazon-event-bridge-replay-api.js";

export type Replay = {
  /** The name of the replay. */
  replayName?: string;
  /** The ARN of the archive to replay event from. */
  eventSourceArn?: string;
  /** The current state of the replay. */
  state?: StateAmazonEventBridgeReplayApi;
  /** A description of why the replay is in the current state. */
  stateReason?: string;
  /**
   * A time stamp for the time to start replaying events. This is determined by the time in the
   * event as described in Time.
   */
  eventStartTime?: Date;
  /**
   * A time stamp for the time to start replaying events. Any event with a creation time prior to
   * the EventEndTime specified is replayed.
   */
  eventEndTime?: Date;
  /** A time stamp for the time that the last event was replayed. */
  eventLastReplayedTime?: Date;
  /** A time stamp for the time that the replay started. */
  replayStartTime?: Date;
  /** A time stamp for the time that the replay completed. */
  replayEndTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaySchema: Schema<Replay> = s.object<Replay>(
  {
    replayName: s.optional(s.string()),
    eventSourceArn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonEventBridgeReplayApiSchema)),
    stateReason: s.optional(s.string()),
    eventStartTime: s.optional(s.dateTime()),
    eventEndTime: s.optional(s.dateTime()),
    eventLastReplayedTime: s.optional(s.dateTime()),
    replayStartTime: s.optional(s.dateTime()),
    replayEndTime: s.optional(s.dateTime()),
    _keysMap: {
      replayName: "ReplayName",
      eventSourceArn: "EventSourceArn",
      state: "State",
      stateReason: "StateReason",
      eventStartTime: "EventStartTime",
      eventEndTime: "EventEndTime",
      eventLastReplayedTime: "EventLastReplayedTime",
      replayStartTime: "ReplayStartTime",
      replayEndTime: "ReplayEndTime",
    },
  },
  { additionalProperties: s.json() },
);
