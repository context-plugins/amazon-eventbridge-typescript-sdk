import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  putPartnerEventsResultEntrySchema,
  type PutPartnerEventsResultEntry,
} from "./put-partner-events-result-entry.js";

export type PutPartnerEventsResponse = {
  /**
   * The number of events from this operation that could not be written to the partner event bus.
   */
  failedEntryCount?: number;
  /**
   * The results for each event entry the partner submitted in this request. If the event was
   * successfully submitted, the entry has the event ID in it. Otherwise, you can use the error code
   * and error message to identify the problem with the entry. For each record, the index of the
   * response element is the same as the index in the request array.
   */
  entries?: PutPartnerEventsResultEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putPartnerEventsResponseSchema: Schema<PutPartnerEventsResponse> =
  s.object<PutPartnerEventsResponse>(
    {
      failedEntryCount: s.optional(s.int()),
      entries: s.optional(s.array(s.lazy(() => putPartnerEventsResultEntrySchema))),
      _keysMap: {
        failedEntryCount: "FailedEntryCount",
        entries: "Entries",
      },
    },
    { additionalProperties: s.json() },
  );
