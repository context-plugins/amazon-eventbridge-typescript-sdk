import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPartnerEventSources = {
  AwsEventsListPartnerEventSources: "AWSEvents.ListPartnerEventSources",
} as const;
export type XAmzTargetListPartnerEventSources =
  | (typeof XAmzTargetListPartnerEventSources)[keyof typeof XAmzTargetListPartnerEventSources]
  | (string & {});

export const xAmzTargetListPartnerEventSourcesSchema: EnumSchema<XAmzTargetListPartnerEventSources> =
  s.enumOf<XAmzTargetListPartnerEventSources>(XAmzTargetListPartnerEventSources);
