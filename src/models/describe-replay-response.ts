import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replayDestinationSchema, type ReplayDestination } from "./replay-destination.js";
import {
  stateAmazonEventBridgeReplayApiSchema,
  type StateAmazonEventBridgeReplayApi,
} from "./state-amazon-event-bridge-replay-api.js";

export type DescribeReplayResponse = {
  /** The name of the replay. */
  replayName?: string;
  /** The ARN of the replay. */
  replayArn?: string;
  /** The description of the replay. */
  description?: string;
  /** The current state of the replay. */
  state?: StateAmazonEventBridgeReplayApi;
  /** The reason that the replay is in the current state. */
  stateReason?: string;
  /** The ARN of the archive events were replayed from. */
  eventSourceArn?: string;
  destination?: ReplayDestination;
  /** The time stamp of the first event that was last replayed from the archive. */
  eventStartTime?: Date;
  /** The time stamp for the last event that was replayed from the archive. */
  eventEndTime?: Date;
  /** The time that the event was last replayed. */
  eventLastReplayedTime?: Date;
  /** A time stamp for the time that the replay started. */
  replayStartTime?: Date;
  /** A time stamp for the time that the replay stopped. */
  replayEndTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplayResponseSchema: Schema<DescribeReplayResponse> = s.object<DescribeReplayResponse>(
  {
    replayName: s.optional(s.string()),
    replayArn: s.optional(s.string()),
    description: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonEventBridgeReplayApiSchema)),
    stateReason: s.optional(s.string()),
    eventSourceArn: s.optional(s.string()),
    destination: s.optional(s.lazy(() => replayDestinationSchema)),
    eventStartTime: s.optional(s.dateTime()),
    eventEndTime: s.optional(s.dateTime()),
    eventLastReplayedTime: s.optional(s.dateTime()),
    replayStartTime: s.optional(s.dateTime()),
    replayEndTime: s.optional(s.dateTime()),
    _keysMap: {
      replayName: "ReplayName",
      replayArn: "ReplayArn",
      description: "Description",
      state: "State",
      stateReason: "StateReason",
      eventSourceArn: "EventSourceArn",
      destination: "Destination",
      eventStartTime: "EventStartTime",
      eventEndTime: "EventEndTime",
      eventLastReplayedTime: "EventLastReplayedTime",
      replayStartTime: "ReplayStartTime",
      replayEndTime: "ReplayEndTime",
    },
  },
  { additionalProperties: s.json() },
);
