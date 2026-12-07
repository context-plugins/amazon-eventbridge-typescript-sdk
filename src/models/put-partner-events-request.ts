import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  putPartnerEventsRequestEntrySchema,
  type PutPartnerEventsRequestEntry,
} from "./put-partner-events-request-entry.js";

export type PutPartnerEventsRequest = {
  /** The list of events to write to the event bus. */
  entries: PutPartnerEventsRequestEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putPartnerEventsRequestSchema: Schema<PutPartnerEventsRequest> =
  s.object<PutPartnerEventsRequest>(
    {
      entries: s.array(s.lazy(() => putPartnerEventsRequestEntrySchema)),
      _keysMap: {
        entries: "Entries",
      },
    },
    { additionalProperties: s.json() },
  );
