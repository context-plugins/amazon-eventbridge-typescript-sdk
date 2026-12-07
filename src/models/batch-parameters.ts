import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchArrayPropertiesSchema, type BatchArrayProperties } from "./batch-array-properties.js";
import { batchRetryStrategySchema, type BatchRetryStrategy } from "./batch-retry-strategy.js";

export type BatchParameters = {
  /**
   * The ARN or name of the job definition to use if the event target is an Batch job. This job
   * definition must already exist.
   */
  jobDefinition: string;
  /** The name to use for this execution of the job, if the target is an Batch job. */
  jobName: string;
  arrayProperties?: BatchArrayProperties;
  retryStrategy?: BatchRetryStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchParametersSchema: Schema<BatchParameters> = s.object<BatchParameters>(
  {
    jobDefinition: s.string(),
    jobName: s.string(),
    arrayProperties: s.optional(s.lazy(() => batchArrayPropertiesSchema)),
    retryStrategy: s.optional(s.lazy(() => batchRetryStrategySchema)),
    _keysMap: {
      jobDefinition: "JobDefinition",
      jobName: "JobName",
      arrayProperties: "ArrayProperties",
      retryStrategy: "RetryStrategy",
    },
  },
  { additionalProperties: s.json() },
);
