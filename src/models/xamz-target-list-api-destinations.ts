import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListApiDestinations = {
  AwsEventsListApiDestinations: "AWSEvents.ListApiDestinations",
} as const;
export type XAmzTargetListApiDestinations =
  | (typeof XAmzTargetListApiDestinations)[keyof typeof XAmzTargetListApiDestinations]
  | (string & {});

export const xAmzTargetListApiDestinationsSchema: EnumSchema<XAmzTargetListApiDestinations> =
  s.enumOf<XAmzTargetListApiDestinations>(XAmzTargetListApiDestinations);
