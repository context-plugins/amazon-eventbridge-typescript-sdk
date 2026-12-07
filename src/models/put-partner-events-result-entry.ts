import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutPartnerEventsResultEntry = {
  /** The ID of the event. */
  eventId?: string;
  /** The error code that indicates why the event submission failed. */
  errorCode?: string;
  /** The error message that explains why the event submission failed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putPartnerEventsResultEntrySchema: Schema<PutPartnerEventsResultEntry> =
  s.object<PutPartnerEventsResultEntry>(
    {
      eventId: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        eventId: "EventId",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
