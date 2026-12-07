import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the archive that was created. */
export const StateCreateArchiveResponse = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  Creating: "CREATING",
  Updating: "UPDATING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type StateCreateArchiveResponse =
  | (typeof StateCreateArchiveResponse)[keyof typeof StateCreateArchiveResponse]
  | (string & {});

export const stateCreateArchiveResponseSchema: EnumSchema<StateCreateArchiveResponse> =
  s.enumOf<StateCreateArchiveResponse>(StateCreateArchiveResponse);
