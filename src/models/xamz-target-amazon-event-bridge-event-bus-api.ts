import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEventBridgeEventBusApi = {
  AwsEventsCreateEventBus: "AWSEvents.CreateEventBus",
} as const;
export type XAmzTargetAmazonEventBridgeEventBusApi =
  | (typeof XAmzTargetAmazonEventBridgeEventBusApi)[keyof typeof XAmzTargetAmazonEventBridgeEventBusApi]
  | (string & {});

export const xAmzTargetAmazonEventBridgeEventBusApiSchema: EnumSchema<XAmzTargetAmazonEventBridgeEventBusApi> =
  s.enumOf<XAmzTargetAmazonEventBridgeEventBusApi>(XAmzTargetAmazonEventBridgeEventBusApi);
