import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deadLetterConfigSchema, type DeadLetterConfig } from "./dead-letter-config.js";
import { logConfigSchema, type LogConfig } from "./log-config.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateEventBusRequest = {
  /**
   * The name of the new event bus. Custom event bus names can't contain the / character, but you
   * can use the / character in partner event bus names. In addition, for partner event buses, the
   * name must exactly match the name of the partner event source that this event bus is matched to.
   * You can't use the name default for a custom event bus, as this name is already used for your
   * account's default event bus.
   */
  name: string;
  /**
   * If you are creating a partner event bus, this specifies the partner event source that the new
   * event bus will be matched with.
   */
  eventSourceName?: string;
  /** The event bus description. */
  description?: string;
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
  deadLetterConfig?: DeadLetterConfig;
  logConfig?: LogConfig;
  /** Tags to associate with the event bus. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEventBusRequestSchema: Schema<CreateEventBusRequest> = s.object<CreateEventBusRequest>(
  {
    name: s.string(),
    eventSourceName: s.optional(s.string()),
    description: s.optional(s.string()),
    kmsKeyIdentifier: s.optional(s.string()),
    deadLetterConfig: s.optional(s.lazy(() => deadLetterConfigSchema)),
    logConfig: s.optional(s.lazy(() => logConfigSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      name: "Name",
      eventSourceName: "EventSourceName",
      description: "Description",
      kmsKeyIdentifier: "KmsKeyIdentifier",
      deadLetterConfig: "DeadLetterConfig",
      logConfig: "LogConfig",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
