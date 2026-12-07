import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReplay = {
  AwsEventsDescribeReplay: "AWSEvents.DescribeReplay",
} as const;
export type XAmzTargetDescribeReplay =
  | (typeof XAmzTargetDescribeReplay)[keyof typeof XAmzTargetDescribeReplay]
  | (string & {});

export const xAmzTargetDescribeReplaySchema: EnumSchema<XAmzTargetDescribeReplay> =
  s.enumOf<XAmzTargetDescribeReplay>(XAmzTargetDescribeReplay);
