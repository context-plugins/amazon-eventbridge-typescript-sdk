import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteEventBus = {
  AwsEventsDeleteEventBus: "AWSEvents.DeleteEventBus",
} as const;
export type XAmzTargetDeleteEventBus =
  | (typeof XAmzTargetDeleteEventBus)[keyof typeof XAmzTargetDeleteEventBus]
  | (string & {});

export const xAmzTargetDeleteEventBusSchema: EnumSchema<XAmzTargetDeleteEventBus> =
  s.enumOf<XAmzTargetDeleteEventBus>(XAmzTargetDeleteEventBus);
