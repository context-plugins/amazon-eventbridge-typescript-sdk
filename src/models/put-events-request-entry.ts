import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutEventsRequestEntry = {
  /**
   * The time stamp of the event, per RFC3339. If no time stamp is provided, the time stamp of the
   * PutEvents call is used.
   */
  time?: Date;
  /**
   * The source of the event. Detail, DetailType, and Source are required for EventBridge to
   * successfully send an event to an event bus. If you include event entries in a request that do
   * not include each of those properties, EventBridge fails that entry. If you submit a request in
   * which none of the entries have each of these properties, EventBridge fails the entire request.
   */
  source?: string;
  /**
   * Amazon Web Services resources, identified by Amazon Resource Name (ARN), which the event
   * primarily concerns. Any number, including zero, may be present.
   */
  resources?: string[];
  /**
   * Free-form string, with a maximum of 128 characters, used to decide what fields to expect in the
   * event detail. Detail, DetailType, and Source are required for EventBridge to successfully send
   * an event to an event bus. If you include event entries in a request that do not include each of
   * those properties, EventBridge fails that entry. If you submit a request in which none of the
   * entries have each of these properties, EventBridge fails the entire request.
   */
  detailType?: string;
  /**
   * A valid JSON object. There is no other schema imposed. The JSON object may contain fields and
   * nested sub-objects. Detail, DetailType, and Source are required for EventBridge to successfully
   * send an event to an event bus. If you include event entries in a request that do not include
   * each of those properties, EventBridge fails that entry. If you submit a request in which none
   * of the entries have each of these properties, EventBridge fails the entire request.
   */
  detail?: string;
  /**
   * The name or ARN of the event bus to receive the event. Only the rules that are associated with
   * this event bus are used to match the event. If you omit this, the default event bus is used. If
   * you're using a global endpoint with a custom bus, you can enter either the name or Amazon
   * Resource Name (ARN) of the event bus in either the primary or secondary Region here.
   * EventBridge then determines the corresponding event bus in the other Region based on the
   * endpoint referenced by the EndpointId. Specifying the event bus ARN is preferred.
   */
  eventBusName?: string;
  /**
   * An X-Ray trace header, which is an http header (X-Amzn-Trace-Id) that contains the trace-id
   * associated with the event. To learn more about X-Ray trace headers, see Tracing header in the
   * X-Ray Developer Guide.
   */
  traceHeader?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEventsRequestEntrySchema: Schema<PutEventsRequestEntry> = s.object<PutEventsRequestEntry>(
  {
    time: s.optional(s.dateTime()),
    source: s.optional(s.string()),
    resources: s.optional(s.array(s.string())),
    detailType: s.optional(s.string()),
    detail: s.optional(s.string()),
    eventBusName: s.optional(s.string()),
    traceHeader: s.optional(s.string()),
    _keysMap: {
      time: "Time",
      source: "Source",
      resources: "Resources",
      detailType: "DetailType",
      detail: "Detail",
      eventBusName: "EventBusName",
      traceHeader: "TraceHeader",
    },
  },
  { additionalProperties: s.json() },
);
