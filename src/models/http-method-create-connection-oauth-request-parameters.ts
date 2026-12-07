import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The method to use for the authorization request. */
export const HttpMethodCreateConnectionOAuthRequestParameters = {
  Get: "GET",
  Post: "POST",
  Put: "PUT",
} as const;
export type HttpMethodCreateConnectionOAuthRequestParameters =
  | (typeof HttpMethodCreateConnectionOAuthRequestParameters)[keyof typeof HttpMethodCreateConnectionOAuthRequestParameters]
  | (string & {});

export const httpMethodCreateConnectionOAuthRequestParametersSchema: EnumSchema<HttpMethodCreateConnectionOAuthRequestParameters> =
  s.enumOf<HttpMethodCreateConnectionOAuthRequestParameters>(
    HttpMethodCreateConnectionOAuthRequestParameters,
  );
