import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePartnerEventSourceResponse = {
  /** The ARN of the partner event source. */
  eventSourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPartnerEventSourceResponseSchema: Schema<CreatePartnerEventSourceResponse> =
  s.object<CreatePartnerEventSourceResponse>(
    {
      eventSourceArn: s.optional(s.string()),
      _keysMap: {
        eventSourceArn: "EventSourceArn",
      },
    },
    { additionalProperties: s.json() },
  );
