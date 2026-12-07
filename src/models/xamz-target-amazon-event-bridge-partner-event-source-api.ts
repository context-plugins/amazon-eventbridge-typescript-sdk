import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEventBridgePartnerEventSourceApi = {
  AwsEventsCreatePartnerEventSource: "AWSEvents.CreatePartnerEventSource",
} as const;
export type XAmzTargetAmazonEventBridgePartnerEventSourceApi =
  | (typeof XAmzTargetAmazonEventBridgePartnerEventSourceApi)[keyof typeof XAmzTargetAmazonEventBridgePartnerEventSourceApi]
  | (string & {});

export const xAmzTargetAmazonEventBridgePartnerEventSourceApiSchema: EnumSchema<XAmzTargetAmazonEventBridgePartnerEventSourceApi> =
  s.enumOf<XAmzTargetAmazonEventBridgePartnerEventSourceApi>(
    XAmzTargetAmazonEventBridgePartnerEventSourceApi,
  );
