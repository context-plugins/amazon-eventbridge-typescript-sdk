import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateArchiveRequest = {
  /** The name of the archive to update. */
  archiveName: string;
  /** The description for the archive. */
  description?: string;
  /** The event pattern to use to filter events sent to the archive. */
  eventPattern?: string;
  /** The number of days to retain events in the archive. */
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

export const updateArchiveRequestSchema: Schema<UpdateArchiveRequest> = s.object<UpdateArchiveRequest>(
  {
    archiveName: s.string(),
    description: s.optional(s.string()),
    eventPattern: s.optional(s.string()),
    retentionDays: s.optional(s.int()),
    kmsKeyIdentifier: s.optional(s.string()),
    _keysMap: {
      archiveName: "ArchiveName",
      description: "Description",
      eventPattern: "EventPattern",
      retentionDays: "RetentionDays",
      kmsKeyIdentifier: "KmsKeyIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
