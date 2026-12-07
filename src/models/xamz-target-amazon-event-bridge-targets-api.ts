import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEventBridgeTargetsApi = {
  AwsEventsListTargetsByRule: "AWSEvents.ListTargetsByRule",
} as const;
export type XAmzTargetAmazonEventBridgeTargetsApi =
  | (typeof XAmzTargetAmazonEventBridgeTargetsApi)[keyof typeof XAmzTargetAmazonEventBridgeTargetsApi]
  | (string & {});

export const xAmzTargetAmazonEventBridgeTargetsApiSchema: EnumSchema<XAmzTargetAmazonEventBridgeTargetsApi> =
  s.enumOf<XAmzTargetAmazonEventBridgeTargetsApi>(XAmzTargetAmazonEventBridgeTargetsApi);
