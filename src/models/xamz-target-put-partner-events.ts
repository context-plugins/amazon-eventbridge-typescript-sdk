import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutPartnerEvents = {
  AwsEventsPutPartnerEvents: "AWSEvents.PutPartnerEvents",
} as const;
export type XAmzTargetPutPartnerEvents =
  | (typeof XAmzTargetPutPartnerEvents)[keyof typeof XAmzTargetPutPartnerEvents]
  | (string & {});

export const xAmzTargetPutPartnerEventsSchema: EnumSchema<XAmzTargetPutPartnerEvents> =
  s.enumOf<XAmzTargetPutPartnerEvents>(XAmzTargetPutPartnerEvents);
