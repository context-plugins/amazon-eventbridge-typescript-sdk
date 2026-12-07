import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVariantUhazkkSchema, type StateVariantUhazkk } from "./state-variant-uhazkk.js";

export type UpdateArchiveResponse = {
  /** The ARN of the archive. */
  archiveArn?: string;
  /** The state of the archive. */
  state?: StateVariantUhazkk;
  /** The reason that the archive is in the current state. */
  stateReason?: string;
  /** The time at which the archive was updated. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateArchiveResponseSchema: Schema<UpdateArchiveResponse> = s.object<UpdateArchiveResponse>(
  {
    archiveArn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateVariantUhazkkSchema)),
    stateReason: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    _keysMap: {
      archiveArn: "ArchiveArn",
      state: "State",
      stateReason: "StateReason",
      creationTime: "CreationTime",
    },
  },
  { additionalProperties: s.json() },
);
