import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The method to use for the API destination. */
export const HttpMethodUpdateApiDestinationRequest = {
  Post: "POST",
  Get: "GET",
  Head: "HEAD",
  Options: "OPTIONS",
  Put: "PUT",
  Patch: "PATCH",
  Delete: "DELETE",
} as const;
export type HttpMethodUpdateApiDestinationRequest =
  | (typeof HttpMethodUpdateApiDestinationRequest)[keyof typeof HttpMethodUpdateApiDestinationRequest]
  | (string & {});

export const httpMethodUpdateApiDestinationRequestSchema: EnumSchema<HttpMethodUpdateApiDestinationRequest> =
  s.enumOf<HttpMethodUpdateApiDestinationRequest>(HttpMethodUpdateApiDestinationRequest);
