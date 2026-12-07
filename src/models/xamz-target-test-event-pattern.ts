import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTestEventPattern = {
  AwsEventsTestEventPattern: "AWSEvents.TestEventPattern",
} as const;
export type XAmzTargetTestEventPattern =
  | (typeof XAmzTargetTestEventPattern)[keyof typeof XAmzTargetTestEventPattern]
  | (string & {});

export const xAmzTargetTestEventPatternSchema: EnumSchema<XAmzTargetTestEventPattern> =
  s.enumOf<XAmzTargetTestEventPattern>(XAmzTargetTestEventPattern);
