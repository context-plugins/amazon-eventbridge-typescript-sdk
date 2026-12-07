import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeEventBusRequest = {
  /**
   * The name or ARN of the event bus to show details for. If you omit this, the default event bus
   * is displayed.
   */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventBusRequestSchema: Schema<DescribeEventBusRequest> =
  s.object<DescribeEventBusRequest>(
    {
      name: s.optional(s.string()),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
