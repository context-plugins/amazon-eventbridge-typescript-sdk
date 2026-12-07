import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  removeTargetsResultEntrySchema,
  type RemoveTargetsResultEntry,
} from "./remove-targets-result-entry.js";

export type RemoveTargetsResponse = {
  /** The number of failed entries. */
  failedEntryCount?: number;
  /** The failed target entries. */
  failedEntries?: RemoveTargetsResultEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTargetsResponseSchema: Schema<RemoveTargetsResponse> = s.object<RemoveTargetsResponse>(
  {
    failedEntryCount: s.optional(s.int()),
    failedEntries: s.optional(s.array(s.lazy(() => removeTargetsResultEntrySchema))),
    _keysMap: {
      failedEntryCount: "FailedEntryCount",
      failedEntries: "FailedEntries",
    },
  },
  { additionalProperties: s.json() },
);
