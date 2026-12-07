import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutPermission = {
  AwsEventsPutPermission: "AWSEvents.PutPermission",
} as const;
export type XAmzTargetPutPermission =
  | (typeof XAmzTargetPutPermission)[keyof typeof XAmzTargetPutPermission]
  | (string & {});

export const xAmzTargetPutPermissionSchema: EnumSchema<XAmzTargetPutPermission> =
  s.enumOf<XAmzTargetPutPermission>(XAmzTargetPutPermission);
