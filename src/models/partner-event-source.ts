import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PartnerEventSource = {
  /** The ARN of the partner event source. */
  arn?: string;
  /** The name of the partner event source. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partnerEventSourceSchema: Schema<PartnerEventSource> = s.object<PartnerEventSource>(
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
