import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deadLetterConfigSchema, type DeadLetterConfig } from "./dead-letter-config.js";
import { logConfigSchema, type LogConfig } from "./log-config.js";

export type DescribeEventBusResponse = {
  /** The name of the event bus. Currently, this is always default. */
  name?: string;
  /**
   * The Amazon Resource Name (ARN) of the account permitted to write events to the current account.
   */
  arn?: string;
  /** The event bus description. */
  description?: string;
  /**
   * The identifier of the KMS customer managed key for EventBridge to use to encrypt events on this
   * event bus, if one has been specified. For more information, see Data encryption in EventBridge
   * in the Amazon EventBridge User Guide.
   */
  kmsKeyIdentifier?: string;
  deadLetterConfig?: DeadLetterConfig;
  /** The policy that enables the external account to send events to your account. */
  policy?: string;
  logConfig?: LogConfig;
  /** The time the event bus was created. */
  creationTime?: Date;
  /** The time the event bus was last modified. */
  lastModifiedTime?: Date;
  /**
   * If the event bus was created on behalf of your account by an Amazon Web Services service, this
   * field displays the principal name of the service that created the event bus.
   */
  managedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventBusResponseSchema: Schema<DescribeEventBusResponse> =
  s.object<DescribeEventBusResponse>(
    {
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      description: s.optional(s.string()),
      kmsKeyIdentifier: s.optional(s.string()),
      deadLetterConfig: s.optional(s.lazy(() => deadLetterConfigSchema)),
      policy: s.optional(s.string()),
      logConfig: s.optional(s.lazy(() => logConfigSchema)),
      creationTime: s.optional(s.dateTime()),
      lastModifiedTime: s.optional(s.dateTime()),
      managedBy: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        arn: "Arn",
        description: "Description",
        kmsKeyIdentifier: "KmsKeyIdentifier",
        deadLetterConfig: "DeadLetterConfig",
        policy: "Policy",
        logConfig: "LogConfig",
        creationTime: "CreationTime",
        lastModifiedTime: "LastModifiedTime",
        managedBy: "ManagedBy",
      },
    },
    { additionalProperties: s.json() },
  );
