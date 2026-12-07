import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveTargetsResultEntry = {
  /** The ID of the target. */
  targetId?: string;
  /**
   * The error code that indicates why the target removal failed. If the value is
   * ConcurrentModificationException, too many requests were made at the same time.
   */
  errorCode?: string;
  /** The error message that explains why the target removal failed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTargetsResultEntrySchema: Schema<RemoveTargetsResultEntry> =
  s.object<RemoveTargetsResultEntry>(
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
