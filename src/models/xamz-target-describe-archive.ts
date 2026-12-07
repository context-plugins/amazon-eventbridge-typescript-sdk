import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeArchive = {
  AwsEventsDescribeArchive: "AWSEvents.DescribeArchive",
} as const;
export type XAmzTargetDescribeArchive =
  | (typeof XAmzTargetDescribeArchive)[keyof typeof XAmzTargetDescribeArchive]
  | (string & {});

export const xAmzTargetDescribeArchiveSchema: EnumSchema<XAmzTargetDescribeArchive> =
  s.enumOf<XAmzTargetDescribeArchive>(XAmzTargetDescribeArchive);
