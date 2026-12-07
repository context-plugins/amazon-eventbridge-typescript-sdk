import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePartnerEventSource = {
  AwsEventsDescribePartnerEventSource: "AWSEvents.DescribePartnerEventSource",
} as const;
export type XAmzTargetDescribePartnerEventSource =
  | (typeof XAmzTargetDescribePartnerEventSource)[keyof typeof XAmzTargetDescribePartnerEventSource]
  | (string & {});

export const xAmzTargetDescribePartnerEventSourceSchema: EnumSchema<XAmzTargetDescribePartnerEventSource> =
  s.enumOf<XAmzTargetDescribePartnerEventSource>(XAmzTargetDescribePartnerEventSource);
