import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The method to use for the request to the HTTP invocation endpoint. */
export const HttpMethodCreateApiDestinationRequest = {
  Post: "POST",
  Get: "GET",
  Head: "HEAD",
  Options: "OPTIONS",
  Put: "PUT",
  Patch: "PATCH",
  Delete: "DELETE",
} as const;
export type HttpMethodCreateApiDestinationRequest =
  | (typeof HttpMethodCreateApiDestinationRequest)[keyof typeof HttpMethodCreateApiDestinationRequest]
  | (string & {});

export const httpMethodCreateApiDestinationRequestSchema: EnumSchema<HttpMethodCreateApiDestinationRequest> =
  s.enumOf<HttpMethodCreateApiDestinationRequest>(HttpMethodCreateApiDestinationRequest);
