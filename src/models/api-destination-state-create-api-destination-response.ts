import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the API destination that was created by the request. */
export const ApiDestinationStateCreateApiDestinationResponse = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type ApiDestinationStateCreateApiDestinationResponse =
  | (typeof ApiDestinationStateCreateApiDestinationResponse)[keyof typeof ApiDestinationStateCreateApiDestinationResponse]
  | (string & {});

export const apiDestinationStateCreateApiDestinationResponseSchema: EnumSchema<ApiDestinationStateCreateApiDestinationResponse> =
  s.enumOf<ApiDestinationStateCreateApiDestinationResponse>(ApiDestinationStateCreateApiDestinationResponse);
