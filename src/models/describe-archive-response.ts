import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVariantUhazkkSchema, type StateVariantUhazkk } from "./state-variant-uhazkk.js";

export type DescribeArchiveResponse = {
  /** The ARN of the archive. */
  archiveArn?: string;
  /** The name of the archive. */
  archiveName?: string;
  /** The ARN of the event source associated with the archive. */
  eventSourceArn?: string;
  /** The description of the archive. */
  description?: string;
  /** The event pattern used to filter events sent to the archive. */
  eventPattern?: string;
  /** The state of the archive. */
  state?: StateVariantUhazkk;
  /** The reason that the archive is in the state. */
  stateReason?: string;
  /**
   * The identifier of the KMS customer managed key for EventBridge to use to encrypt this archive,
   * if one has been specified. For more information, see Encrypting archives in the Amazon
   * EventBridge User Guide.
   */
  kmsKeyIdentifier?: string;
  /** The number of days to retain events for in the archive. */
  retentionDays?: number;
  /** The size of the archive in bytes. */
  sizeBytes?: number;
  /** The number of events in the archive. */
  eventCount?: number;
  /** The time at which the archive was created. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeArchiveResponseSchema: Schema<DescribeArchiveResponse> =
  s.object<DescribeArchiveResponse>(
    {
      archiveArn: s.optional(s.string()),
      archiveName: s.optional(s.string()),
      eventSourceArn: s.optional(s.string()),
      description: s.optional(s.string()),
      eventPattern: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateVariantUhazkkSchema)),
      stateReason: s.optional(s.string()),
      kmsKeyIdentifier: s.optional(s.string()),
      retentionDays: s.optional(s.int()),
      sizeBytes: s.optional(s.int()),
      eventCount: s.optional(s.int()),
      creationTime: s.optional(s.dateTime()),
      _keysMap: {
        archiveArn: "ArchiveArn",
        archiveName: "ArchiveName",
        eventSourceArn: "EventSourceArn",
        description: "Description",
        eventPattern: "EventPattern",
        state: "State",
        stateReason: "StateReason",
        kmsKeyIdentifier: "KmsKeyIdentifier",
        retentionDays: "RetentionDays",
        sizeBytes: "SizeBytes",
        eventCount: "EventCount",
        creationTime: "CreationTime",
      },
    },
    { additionalProperties: s.json() },
  );
