import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEventBridgeReplayApi = {
  AwsEventsCancelReplay: "AWSEvents.CancelReplay",
} as const;
export type XAmzTargetAmazonEventBridgeReplayApi =
  | (typeof XAmzTargetAmazonEventBridgeReplayApi)[keyof typeof XAmzTargetAmazonEventBridgeReplayApi]
  | (string & {});

export const xAmzTargetAmazonEventBridgeReplayApiSchema: EnumSchema<XAmzTargetAmazonEventBridgeReplayApi> =
  s.enumOf<XAmzTargetAmazonEventBridgeReplayApi>(XAmzTargetAmazonEventBridgeReplayApi);
