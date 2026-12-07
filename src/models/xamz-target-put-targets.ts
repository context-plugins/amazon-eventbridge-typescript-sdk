import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutTargets = {
  AwsEventsPutTargets: "AWSEvents.PutTargets",
} as const;
export type XAmzTargetPutTargets =
  | (typeof XAmzTargetPutTargets)[keyof typeof XAmzTargetPutTargets]
  | (string & {});

export const xAmzTargetPutTargetsSchema: EnumSchema<XAmzTargetPutTargets> =
  s.enumOf<XAmzTargetPutTargets>(XAmzTargetPutTargets);
