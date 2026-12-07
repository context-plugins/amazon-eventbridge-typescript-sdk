import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The method to use to connect to the HTTP endpoint. */
export const HttpMethodEnum = {
  Post: "POST",
  Get: "GET",
  Head: "HEAD",
  Options: "OPTIONS",
  Put: "PUT",
  Patch: "PATCH",
  Delete: "DELETE",
} as const;
export type HttpMethodEnum = (typeof HttpMethodEnum)[keyof typeof HttpMethodEnum] | (string & {});

export const httpMethodEnumSchema: EnumSchema<HttpMethodEnum> = s.enumOf<HttpMethodEnum>(HttpMethodEnum);
