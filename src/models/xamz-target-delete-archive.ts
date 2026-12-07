import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteArchive = {
  AwsEventsDeleteArchive: "AWSEvents.DeleteArchive",
} as const;
export type XAmzTargetDeleteArchive =
  | (typeof XAmzTargetDeleteArchive)[keyof typeof XAmzTargetDeleteArchive]
  | (string & {});

export const xAmzTargetDeleteArchiveSchema: EnumSchema<XAmzTargetDeleteArchive> =
  s.enumOf<XAmzTargetDeleteArchive>(XAmzTargetDeleteArchive);
