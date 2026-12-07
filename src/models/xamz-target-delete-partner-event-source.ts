import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePartnerEventSource = {
  AwsEventsDeletePartnerEventSource: "AWSEvents.DeletePartnerEventSource",
} as const;
export type XAmzTargetDeletePartnerEventSource =
  | (typeof XAmzTargetDeletePartnerEventSource)[keyof typeof XAmzTargetDeletePartnerEventSource]
  | (string & {});

export const xAmzTargetDeletePartnerEventSourceSchema: EnumSchema<XAmzTargetDeletePartnerEventSource> =
  s.enumOf<XAmzTargetDeletePartnerEventSource>(XAmzTargetDeletePartnerEventSource);
