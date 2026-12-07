import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEventBridgeEventsApi = {
  AwsEventsPutEvents: "AWSEvents.PutEvents",
} as const;
export type XAmzTargetAmazonEventBridgeEventsApi =
  | (typeof XAmzTargetAmazonEventBridgeEventsApi)[keyof typeof XAmzTargetAmazonEventBridgeEventsApi]
  | (string & {});

export const xAmzTargetAmazonEventBridgeEventsApiSchema: EnumSchema<XAmzTargetAmazonEventBridgeEventsApi> =
  s.enumOf<XAmzTargetAmazonEventBridgeEventsApi>(XAmzTargetAmazonEventBridgeEventsApi);
