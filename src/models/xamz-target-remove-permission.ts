import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemovePermission = {
  AwsEventsRemovePermission: "AWSEvents.RemovePermission",
} as const;
export type XAmzTargetRemovePermission =
  | (typeof XAmzTargetRemovePermission)[keyof typeof XAmzTargetRemovePermission]
  | (string & {});

export const xAmzTargetRemovePermissionSchema: EnumSchema<XAmzTargetRemovePermission> =
  s.enumOf<XAmzTargetRemovePermission>(XAmzTargetRemovePermission);
