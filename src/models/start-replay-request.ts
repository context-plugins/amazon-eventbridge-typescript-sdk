import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replayDestinationSchema, type ReplayDestination } from "./replay-destination.js";

export type StartReplayRequest = {
  /** The name of the replay to start. */
  replayName: string;
  /** A description for the replay to start. */
  description?: string;
  /** The ARN of the archive to replay events from. */
  eventSourceArn: string;
  /**
   * A time stamp for the time to start replaying events. Only events that occurred between the
   * EventStartTime and EventEndTime are replayed.
   */
  eventStartTime: Date;
  /**
   * A time stamp for the time to stop replaying events. Only events that occurred between the
   * EventStartTime and EventEndTime are replayed.
   */
  eventEndTime: Date;
  destination: ReplayDestination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReplayRequestSchema: Schema<StartReplayRequest> = s.object<StartReplayRequest>(
  {
    replayName: s.string(),
    description: s.optional(s.string()),
    eventSourceArn: s.string(),
    eventStartTime: s.dateTime(),
    eventEndTime: s.dateTime(),
    destination: replayDestinationSchema,
    _keysMap: {
      replayName: "ReplayName",
      description: "Description",
      eventSourceArn: "EventSourceArn",
      eventStartTime: "EventStartTime",
      eventEndTime: "EventEndTime",
      destination: "Destination",
    },
  },
  { additionalProperties: s.json() },
);
