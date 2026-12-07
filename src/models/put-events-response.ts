import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { putEventsResultEntrySchema, type PutEventsResultEntry } from "./put-events-result-entry.js";

export type PutEventsResponse = {
  /** The number of failed entries. */
  failedEntryCount?: number;
  /**
   * The successfully and unsuccessfully ingested events results. If the ingestion was successful,
   * the entry has the event ID in it. Otherwise, you can use the error code and error message to
   * identify the problem with the entry. For each record, the index of the response element is the
   * same as the index in the request array.
   */
  entries?: PutEventsResultEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEventsResponseSchema: Schema<PutEventsResponse> = s.object<PutEventsResponse>(
  {
    failedEntryCount: s.optional(s.int()),
    entries: s.optional(s.array(s.lazy(() => putEventsResultEntrySchema))),
    _keysMap: {
      failedEntryCount: "FailedEntryCount",
      entries: "Entries",
    },
  },
  { additionalProperties: s.json() },
);
