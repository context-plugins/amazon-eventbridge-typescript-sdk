import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConnection = {
  AwsEventsDescribeConnection: "AWSEvents.DescribeConnection",
} as const;
export type XAmzTargetDescribeConnection =
  | (typeof XAmzTargetDescribeConnection)[keyof typeof XAmzTargetDescribeConnection]
  | (string & {});

export const xAmzTargetDescribeConnectionSchema: EnumSchema<XAmzTargetDescribeConnection> =
  s.enumOf<XAmzTargetDescribeConnection>(XAmzTargetDescribeConnection);
