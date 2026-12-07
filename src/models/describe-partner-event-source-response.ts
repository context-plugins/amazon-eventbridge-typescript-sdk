import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribePartnerEventSourceResponse = {
  /** The ARN of the event source. */
  arn?: string;
  /** The name of the event source. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePartnerEventSourceResponseSchema: Schema<DescribePartnerEventSourceResponse> =
  s.object<DescribePartnerEventSourceResponse>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
