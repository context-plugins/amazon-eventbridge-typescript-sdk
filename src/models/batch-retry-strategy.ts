import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchRetryStrategy = {
  /** The number of times to attempt to retry, if the job fails. Valid values are 1–10. */
  attempts?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchRetryStrategySchema: Schema<BatchRetryStrategy> = s.object<BatchRetryStrategy>(
  {
    attempts: s.optional(s.int()),
    _keysMap: {
      attempts: "Attempts",
    },
  },
  { additionalProperties: s.json() },
);
