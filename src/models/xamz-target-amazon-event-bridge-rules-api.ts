import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEventBridgeRulesApi = {
  AwsEventsDeleteRule: "AWSEvents.DeleteRule",
} as const;
export type XAmzTargetAmazonEventBridgeRulesApi =
  | (typeof XAmzTargetAmazonEventBridgeRulesApi)[keyof typeof XAmzTargetAmazonEventBridgeRulesApi]
  | (string & {});

export const xAmzTargetAmazonEventBridgeRulesApiSchema: EnumSchema<XAmzTargetAmazonEventBridgeRulesApi> =
  s.enumOf<XAmzTargetAmazonEventBridgeRulesApi>(XAmzTargetAmazonEventBridgeRulesApi);
