import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetryPolicy = {
  /**
   * The maximum number of retry attempts to make before the request fails. Retry attempts continue
   * until either the maximum number of attempts is made or until the duration of the
   * MaximumEventAgeInSeconds is met.
   */
  maximumRetryAttempts?: number;
  /** The maximum amount of time, in seconds, to continue to make retry attempts. */
  maximumEventAgeInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryPolicySchema: Schema<RetryPolicy> = s.object<RetryPolicy>(
  {
    maximumRetryAttempts: s.optional(s.int()),
    maximumEventAgeInSeconds: s.optional(s.int()),
    _keysMap: {
      maximumRetryAttempts: "MaximumRetryAttempts",
      maximumEventAgeInSeconds: "MaximumEventAgeInSeconds",
    },
  },
  { additionalProperties: s.json() },
);
