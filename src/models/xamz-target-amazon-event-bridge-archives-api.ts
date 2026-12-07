import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonEventBridgeArchivesApi = {
  AwsEventsCreateArchive: "AWSEvents.CreateArchive",
} as const;
export type XAmzTargetAmazonEventBridgeArchivesApi =
  | (typeof XAmzTargetAmazonEventBridgeArchivesApi)[keyof typeof XAmzTargetAmazonEventBridgeArchivesApi]
  | (string & {});

export const xAmzTargetAmazonEventBridgeArchivesApiSchema: EnumSchema<XAmzTargetAmazonEventBridgeArchivesApi> =
  s.enumOf<XAmzTargetAmazonEventBridgeArchivesApi>(XAmzTargetAmazonEventBridgeArchivesApi);
