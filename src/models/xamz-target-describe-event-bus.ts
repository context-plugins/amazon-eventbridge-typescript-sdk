import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEventBus = {
  AwsEventsDescribeEventBus: "AWSEvents.DescribeEventBus",
} as const;
export type XAmzTargetDescribeEventBus =
  | (typeof XAmzTargetDescribeEventBus)[keyof typeof XAmzTargetDescribeEventBus]
  | (string & {});

export const xAmzTargetDescribeEventBusSchema: EnumSchema<XAmzTargetDescribeEventBus> =
  s.enumOf<XAmzTargetDescribeEventBus>(XAmzTargetDescribeEventBus);
