import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the API destination that was updated. */
export const ApiDestinationStateUpdateApiDestinationResponse = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type ApiDestinationStateUpdateApiDestinationResponse =
  | (typeof ApiDestinationStateUpdateApiDestinationResponse)[keyof typeof ApiDestinationStateUpdateApiDestinationResponse]
  | (string & {});

export const apiDestinationStateUpdateApiDestinationResponseSchema: EnumSchema<ApiDestinationStateUpdateApiDestinationResponse> =
  s.enumOf<ApiDestinationStateUpdateApiDestinationResponse>(ApiDestinationStateUpdateApiDestinationResponse);
