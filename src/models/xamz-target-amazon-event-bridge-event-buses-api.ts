import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEventBridgeEventBusesApi = {
  AwsEventsListEventBuses: "AWSEvents.ListEventBuses",
} as const;
export type XAmzTargetAmazonEventBridgeEventBusesApi =
  | (typeof XAmzTargetAmazonEventBridgeEventBusesApi)[keyof typeof XAmzTargetAmazonEventBridgeEventBusesApi]
  | (string & {});

export const xAmzTargetAmazonEventBridgeEventBusesApiSchema: EnumSchema<XAmzTargetAmazonEventBridgeEventBusesApi> =
  s.enumOf<XAmzTargetAmazonEventBridgeEventBusesApi>(XAmzTargetAmazonEventBridgeEventBusesApi);
