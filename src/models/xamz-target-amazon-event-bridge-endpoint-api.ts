import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEventBridgeEndpointApi = {
  AwsEventsCreateEndpoint: "AWSEvents.CreateEndpoint",
} as const;
export type XAmzTargetAmazonEventBridgeEndpointApi =
  | (typeof XAmzTargetAmazonEventBridgeEndpointApi)[keyof typeof XAmzTargetAmazonEventBridgeEndpointApi]
  | (string & {});

export const xAmzTargetAmazonEventBridgeEndpointApiSchema: EnumSchema<XAmzTargetAmazonEventBridgeEndpointApi> =
  s.enumOf<XAmzTargetAmazonEventBridgeEndpointApi>(XAmzTargetAmazonEventBridgeEndpointApi);
