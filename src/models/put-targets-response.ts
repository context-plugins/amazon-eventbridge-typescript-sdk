import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { putTargetsResultEntrySchema, type PutTargetsResultEntry } from "./put-targets-result-entry.js";

export type PutTargetsResponse = {
  /** The number of failed entries. */
  failedEntryCount?: number;
  /** The failed target entries. */
  failedEntries?: PutTargetsResultEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putTargetsResponseSchema: Schema<PutTargetsResponse> = s.object<PutTargetsResponse>(
  {
    failedEntryCount: s.optional(s.int()),
    failedEntries: s.optional(s.array(s.lazy(() => putTargetsResultEntrySchema))),
    _keysMap: {
      failedEntryCount: "FailedEntryCount",
      failedEntries: "FailedEntries",
    },
  },
  { additionalProperties: s.json() },
);
