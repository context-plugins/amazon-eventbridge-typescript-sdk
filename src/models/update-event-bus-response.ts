import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deadLetterConfigSchema, type DeadLetterConfig } from "./dead-letter-config.js";
import { logConfigSchema, type LogConfig } from "./log-config.js";

export type UpdateEventBusResponse = {
  /** The event bus Amazon Resource Name (ARN). */
  arn?: string;
  /** The event bus name. */
  name?: string;
  /**
   * The identifier of the KMS customer managed key for EventBridge to use to encrypt events on this
   * event bus, if one has been specified. For more information, see Data encryption in EventBridge
   * in the Amazon EventBridge User Guide.
   */
  kmsKeyIdentifier?: string;
  /** The event bus description. */
  description?: string;
  deadLetterConfig?: DeadLetterConfig;
  logConfig?: LogConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEventBusResponseSchema: Schema<UpdateEventBusResponse> = s.object<UpdateEventBusResponse>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    kmsKeyIdentifier: s.optional(s.string()),
    description: s.optional(s.string()),
    deadLetterConfig: s.optional(s.lazy(() => deadLetterConfigSchema)),
    logConfig: s.optional(s.lazy(() => logConfigSchema)),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      kmsKeyIdentifier: "KmsKeyIdentifier",
      description: "Description",
      deadLetterConfig: "DeadLetterConfig",
      logConfig: "LogConfig",
    },
  },
  { additionalProperties: s.json() },
);
