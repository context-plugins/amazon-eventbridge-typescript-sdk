import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the replay. */
export const StateVariantOgvhei = {
  Starting: "STARTING",
  Running: "RUNNING",
  Cancelling: "CANCELLING",
  Completed: "COMPLETED",
  Cancelled: "CANCELLED",
  Failed: "FAILED",
} as const;
export type StateVariantOgvhei = (typeof StateVariantOgvhei)[keyof typeof StateVariantOgvhei] | (string & {});

export const stateVariantOgvheiSchema: EnumSchema<StateVariantOgvhei> =
  s.enumOf<StateVariantOgvhei>(StateVariantOgvhei);
