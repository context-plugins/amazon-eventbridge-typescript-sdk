import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutPartnerEventsRequestEntry = {
  /** The date and time of the event. */
  time?: Date;
  /**
   * The event source that is generating the entry. Detail, DetailType, and Source are required for
   * EventBridge to successfully send an event to an event bus. If you include event entries in a
   * request that do not include each of those properties, EventBridge fails that entry. If you
   * submit a request in which none of the entries have each of these properties, EventBridge fails
   * the entire request.
   */
  source?: string;
  /**
   * Amazon Web Services resources, identified by Amazon Resource Name (ARN), which the event
   * primarily concerns. Any number, including zero, may be present.
   */
  resources?: string[];
  /**
   * A free-form string, with a maximum of 128 characters, used to decide what fields to expect in
   * the event detail. Detail, DetailType, and Source are required for EventBridge to successfully
   * send an event to an event bus. If you include event entries in a request that do not include
   * each of those properties, EventBridge fails that entry. If you submit a request in which none
   * of the entries have each of these properties, EventBridge fails the entire request.
   */
  detailType?: string;
  /**
   * A valid JSON string. There is no other schema imposed. The JSON string may contain fields and
   * nested sub-objects. Detail, DetailType, and Source are required for EventBridge to successfully
   * send an event to an event bus. If you include event entries in a request that do not include
   * each of those properties, EventBridge fails that entry. If you submit a request in which none
   * of the entries have each of these properties, EventBridge fails the entire request.
   */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putPartnerEventsRequestEntrySchema: Schema<PutPartnerEventsRequestEntry> =
  s.object<PutPartnerEventsRequestEntry>(
    {
      time: s.optional(s.dateTime()),
      source: s.optional(s.string()),
      resources: s.optional(s.array(s.string())),
      detailType: s.optional(s.string()),
      detail: s.optional(s.string()),
      _keysMap: {
        time: "Time",
        source: "Source",
        resources: "Resources",
        detailType: "DetailType",
        detail: "Detail",
      },
    },
    { additionalProperties: s.json() },
  );
