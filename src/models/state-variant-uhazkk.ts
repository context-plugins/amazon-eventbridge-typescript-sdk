import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the archive. */
export const StateVariantUhazkk = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  Creating: "CREATING",
  Updating: "UPDATING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type StateVariantUhazkk = (typeof StateVariantUhazkk)[keyof typeof StateVariantUhazkk] | (string & {});

export const stateVariantUhazkkSchema: EnumSchema<StateVariantUhazkk> =
  s.enumOf<StateVariantUhazkk>(StateVariantUhazkk);
