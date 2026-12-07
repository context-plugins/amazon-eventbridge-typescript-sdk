import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeactivateEventSource = {
  AwsEventsDeactivateEventSource: "AWSEvents.DeactivateEventSource",
} as const;
export type XAmzTargetDeactivateEventSource =
  | (typeof XAmzTargetDeactivateEventSource)[keyof typeof XAmzTargetDeactivateEventSource]
  | (string & {});

export const xAmzTargetDeactivateEventSourceSchema: EnumSchema<XAmzTargetDeactivateEventSource> =
  s.enumOf<XAmzTargetDeactivateEventSource>(XAmzTargetDeactivateEventSource);
