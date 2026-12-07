import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type Archive = {
  /** The name of the archive. */
  archiveName?: string;
  /**
   * The ARN of the event bus associated with the archive. Only events from this event bus are sent
   * to the archive.
   */
  eventSourceArn?: string;
  /** The current state of the archive. */
  state?: State;
  /** A description for the reason that the archive is in the current state. */
  stateReason?: string;
  /** The number of days to retain events in the archive before they are deleted. */
  retentionDays?: number;
  /** The size of the archive, in bytes. */
  sizeBytes?: number;
  /** The number of events in the archive. */
  eventCount?: number;
  /** The time stamp for the time that the archive was created. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const archiveSchema: Schema<Archive> = s.object<Archive>(
  {
    archiveName: s.optional(s.string()),
    eventSourceArn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    stateReason: s.optional(s.string()),
    retentionDays: s.optional(s.int()),
    sizeBytes: s.optional(s.int()),
    eventCount: s.optional(s.int()),
    creationTime: s.optional(s.dateTime()),
    _keysMap: {
      archiveName: "ArchiveName",
      eventSourceArn: "EventSourceArn",
      state: "State",
      stateReason: "StateReason",
      retentionDays: "RetentionDays",
      sizeBytes: "SizeBytes",
      eventCount: "EventCount",
      creationTime: "CreationTime",
    },
  },
  { additionalProperties: s.json() },
);
