import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestEventPatternRequest = {
  /**
   * The event pattern. For more information, see Events and Event Patterns in the Amazon
   * EventBridge User Guide .
   */
  eventPattern: string;
  /**
   * The event, in JSON format, to test against the event pattern. The JSON must follow the format
   * specified in Amazon Web Services Events, and the following fields are mandatory: id account
   * source time region resources detail-type
   */
  event: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testEventPatternRequestSchema: Schema<TestEventPatternRequest> =
  s.object<TestEventPatternRequest>(
    {
      eventPattern: s.string(),
      event: s.string(),
      _keysMap: {
        eventPattern: "EventPattern",
        event: "Event",
      },
    },
    { additionalProperties: s.json() },
  );
