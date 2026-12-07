import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEventBridgeOperationsApi = {
  AwsEventsActivateEventSource: "AWSEvents.ActivateEventSource",
} as const;
export type XAmzTargetAmazonEventBridgeOperationsApi =
  | (typeof XAmzTargetAmazonEventBridgeOperationsApi)[keyof typeof XAmzTargetAmazonEventBridgeOperationsApi]
  | (string & {});

export const xAmzTargetAmazonEventBridgeOperationsApiSchema: EnumSchema<XAmzTargetAmazonEventBridgeOperationsApi> =
  s.enumOf<XAmzTargetAmazonEventBridgeOperationsApi>(XAmzTargetAmazonEventBridgeOperationsApi);
