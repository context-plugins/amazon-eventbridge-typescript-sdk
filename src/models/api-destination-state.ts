import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the API destination. */
export const ApiDestinationState = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type ApiDestinationState =
  | (typeof ApiDestinationState)[keyof typeof ApiDestinationState]
  | (string & {});

export const apiDestinationStateSchema: EnumSchema<ApiDestinationState> =
  s.enumOf<ApiDestinationState>(ApiDestinationState);
