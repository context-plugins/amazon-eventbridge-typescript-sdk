import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deadLetterConfigSchema, type DeadLetterConfig } from "./dead-letter-config.js";
import { logConfigSchema, type LogConfig } from "./log-config.js";

export type UpdateEventBusRequest = {
  /** The name of the event bus. */
  name?: string;
  /**
   * The identifier of the KMS customer managed key for EventBridge to use, if you choose to use a
   * customer managed key to encrypt events on this event bus. The identifier can be the key Amazon
   * Resource Name (ARN), KeyId, key alias, or key alias ARN. If you do not specify a customer
   * managed key identifier, EventBridge uses an Amazon Web Services owned key to encrypt events on
   * the event bus. For more information, see Identify and view keys in the Key Management Service
   * Developer Guide. Schema discovery is not supported for event buses encrypted using a customer
   * managed key. EventBridge returns an er
   */
  kmsKeyIdentifier?: string;
  /** The event bus description. */
  description?: string;
  deadLetterConfig?: DeadLetterConfig;
  logConfig?: LogConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEventBusRequestSchema: Schema<UpdateEventBusRequest> = s.object<UpdateEventBusRequest>(
  {
    name: s.optional(s.string()),
    kmsKeyIdentifier: s.optional(s.string()),
    description: s.optional(s.string()),
    deadLetterConfig: s.optional(s.lazy(() => deadLetterConfigSchema)),
    logConfig: s.optional(s.lazy(() => logConfigSchema)),
    _keysMap: {
      name: "Name",
      kmsKeyIdentifier: "KmsKeyIdentifier",
      description: "Description",
      deadLetterConfig: "DeadLetterConfig",
      logConfig: "LogConfig",
    },
  },
  { additionalProperties: s.json() },
);
