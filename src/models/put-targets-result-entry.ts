import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutTargetsResultEntry = {
  /** The ID of the target. */
  targetId?: string;
  /**
   * The error code that indicates why the target addition failed. If the value is
   * ConcurrentModificationException, too many requests were made at the same time.
   */
  errorCode?: string;
  /** The error message that explains why the target addition failed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putTargetsResultEntrySchema: Schema<PutTargetsResultEntry> = s.object<PutTargetsResultEntry>(
  {
    targetId: s.optional(s.string()),
    errorCode: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    _keysMap: {
      targetId: "TargetId",
      errorCode: "ErrorCode",
      errorMessage: "ErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
