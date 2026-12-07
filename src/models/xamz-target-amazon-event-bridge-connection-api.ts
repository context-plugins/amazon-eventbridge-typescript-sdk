import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEventBridgeConnectionApi = {
  AwsEventsCreateConnection: "AWSEvents.CreateConnection",
} as const;
export type XAmzTargetAmazonEventBridgeConnectionApi =
  | (typeof XAmzTargetAmazonEventBridgeConnectionApi)[keyof typeof XAmzTargetAmazonEventBridgeConnectionApi]
  | (string & {});

export const xAmzTargetAmazonEventBridgeConnectionApiSchema: EnumSchema<XAmzTargetAmazonEventBridgeConnectionApi> =
  s.enumOf<XAmzTargetAmazonEventBridgeConnectionApi>(XAmzTargetAmazonEventBridgeConnectionApi);
