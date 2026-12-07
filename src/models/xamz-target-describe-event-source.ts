import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEventSource = {
  AwsEventsDescribeEventSource: "AWSEvents.DescribeEventSource",
} as const;
export type XAmzTargetDescribeEventSource =
  | (typeof XAmzTargetDescribeEventSource)[keyof typeof XAmzTargetDescribeEventSource]
  | (string & {});

export const xAmzTargetDescribeEventSourceSchema: EnumSchema<XAmzTargetDescribeEventSource> =
  s.enumOf<XAmzTargetDescribeEventSource>(XAmzTargetDescribeEventSource);
