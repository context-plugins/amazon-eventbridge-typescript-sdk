import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { putEventsRequestEntrySchema, type PutEventsRequestEntry } from "./put-events-request-entry.js";

export type PutEventsRequest = {
  /**
   * The entry that defines an event in your system. You can specify several parameters for the
   * entry such as the source and type of the event, resources associated with the event, and so on.
   */
  entries: PutEventsRequestEntry[];
  /**
   * The URL subdomain of the endpoint. For example, if the URL for Endpoint is
   * https://abcde.veo.endpoints.event.amazonaws.com, then the EndpointId is abcde.veo. When using
   * Java, you must include auth-crt on the class path.
   */
  endpointId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEventsRequestSchema: Schema<PutEventsRequest> = s.object<PutEventsRequest>(
  {
    entries: s.array(s.lazy(() => putEventsRequestEntrySchema)),
    endpointId: s.optional(s.string()),
    _keysMap: {
      entries: "Entries",
      endpointId: "EndpointId",
    },
  },
  { additionalProperties: s.json() },
);
