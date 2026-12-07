import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateCreateArchiveResponseSchema,
  type StateCreateArchiveResponse,
} from "./state-create-archive-response.js";

export type CreateArchiveResponse = {
  /** The ARN of the archive that was created. */
  archiveArn?: string;
  /** The state of the archive that was created. */
  state?: StateCreateArchiveResponse;
  /** The reason that the archive is in the state. */
  stateReason?: string;
  /** The time at which the archive was created. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createArchiveResponseSchema: Schema<CreateArchiveResponse> = s.object<CreateArchiveResponse>(
  {
    archiveArn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateCreateArchiveResponseSchema)),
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
