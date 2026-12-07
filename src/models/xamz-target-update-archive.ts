import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateArchive = {
  AwsEventsUpdateArchive: "AWSEvents.UpdateArchive",
} as const;
export type XAmzTargetUpdateArchive =
  | (typeof XAmzTargetUpdateArchive)[keyof typeof XAmzTargetUpdateArchive]
  | (string & {});

export const xAmzTargetUpdateArchiveSchema: EnumSchema<XAmzTargetUpdateArchive> =
  s.enumOf<XAmzTargetUpdateArchive>(XAmzTargetUpdateArchive);
