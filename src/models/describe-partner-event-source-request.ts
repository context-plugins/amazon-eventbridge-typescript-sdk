import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribePartnerEventSourceRequest = {
  /** The name of the event source to display. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePartnerEventSourceRequestSchema: Schema<DescribePartnerEventSourceRequest> =
  s.object<DescribePartnerEventSourceRequest>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
