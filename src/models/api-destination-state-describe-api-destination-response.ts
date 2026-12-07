import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the API destination retrieved. */
export const ApiDestinationStateDescribeApiDestinationResponse = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type ApiDestinationStateDescribeApiDestinationResponse =
  | (typeof ApiDestinationStateDescribeApiDestinationResponse)[keyof typeof ApiDestinationStateDescribeApiDestinationResponse]
  | (string & {});

export const apiDestinationStateDescribeApiDestinationResponseSchema: EnumSchema<ApiDestinationStateDescribeApiDestinationResponse> =
  s.enumOf<ApiDestinationStateDescribeApiDestinationResponse>(
    ApiDestinationStateDescribeApiDestinationResponse,
  );
