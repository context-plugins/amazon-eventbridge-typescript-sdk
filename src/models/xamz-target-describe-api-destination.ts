import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeApiDestination = {
  AwsEventsDescribeApiDestination: "AWSEvents.DescribeApiDestination",
} as const;
export type XAmzTargetDescribeApiDestination =
  | (typeof XAmzTargetDescribeApiDestination)[keyof typeof XAmzTargetDescribeApiDestination]
  | (string & {});

export const xAmzTargetDescribeApiDestinationSchema: EnumSchema<XAmzTargetDescribeApiDestination> =
  s.enumOf<XAmzTargetDescribeApiDestination>(XAmzTargetDescribeApiDestination);
