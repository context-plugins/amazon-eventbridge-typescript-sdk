import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The method used to connect to the HTTP endpoint. */
export const HttpMethodAmazonEventBridgeConnectionApi = {
  Get: "GET",
  Post: "POST",
  Put: "PUT",
} as const;
export type HttpMethodAmazonEventBridgeConnectionApi =
  | (typeof HttpMethodAmazonEventBridgeConnectionApi)[keyof typeof HttpMethodAmazonEventBridgeConnectionApi]
  | (string & {});

export const httpMethodAmazonEventBridgeConnectionApiSchema: EnumSchema<HttpMethodAmazonEventBridgeConnectionApi> =
  s.enumOf<HttpMethodAmazonEventBridgeConnectionApi>(HttpMethodAmazonEventBridgeConnectionApi);
