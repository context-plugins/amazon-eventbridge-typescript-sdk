import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveTargets = {
  AwsEventsRemoveTargets: "AWSEvents.RemoveTargets",
} as const;
export type XAmzTargetRemoveTargets =
  | (typeof XAmzTargetRemoveTargets)[keyof typeof XAmzTargetRemoveTargets]
  | (string & {});

export const xAmzTargetRemoveTargetsSchema: EnumSchema<XAmzTargetRemoveTargets> =
  s.enumOf<XAmzTargetRemoveTargets>(XAmzTargetRemoveTargets);
