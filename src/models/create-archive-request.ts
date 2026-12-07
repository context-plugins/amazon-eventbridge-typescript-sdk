import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateArchiveRequest = {
  /** The name for the archive to create. */
  archiveName: string;
  /** The ARN of the event bus that sends events to the archive. */
  eventSourceArn: string;
  /** A description for the archive. */
  description?: string;
  /** An event pattern to use to filter events sent to the archive. */
  eventPattern?: string;
  /**
   * The number of days to retain events for. Default value is 0. If set to 0, events are retained
   * indefinitely
   */
  retentionDays?: number;
  /**
   * The identifier of the KMS customer managed key for EventBridge to use, if you choose to use a
   * customer managed key to encrypt this archive. The identifier can be the key Amazon Resource
   * Name (ARN), KeyId, key alias, or key alias ARN. If you do not specify a customer managed key
   * identifier, EventBridge uses an Amazon Web Services owned key to encrypt the archive. For more
   * information, see Identify and view keys in the Key Management Service Developer Guide. If you
   * have specified that EventBridge use a customer managed key for encrypting the source event bus,
   * we strongly recommend you also speci
   */
  kmsKeyIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createArchiveRequestSchema: Schema<CreateArchiveRequest> = s.object<CreateArchiveRequest>(
  {
    archiveName: s.string(),
    eventSourceArn: s.string(),
    description: s.optional(s.string()),
    eventPattern: s.optional(s.string()),
    retentionDays: s.optional(s.int()),
    kmsKeyIdentifier: s.optional(s.string()),
    _keysMap: {
      archiveName: "ArchiveName",
      eventSourceArn: "EventSourceArn",
      description: "Description",
      eventPattern: "EventPattern",
      retentionDays: "RetentionDays",
      kmsKeyIdentifier: "KmsKeyIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
