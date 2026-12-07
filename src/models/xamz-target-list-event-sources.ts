import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEventSources = {
  AwsEventsListEventSources: "AWSEvents.ListEventSources",
} as const;
export type XAmzTargetListEventSources =
  | (typeof XAmzTargetListEventSources)[keyof typeof XAmzTargetListEventSources]
  | (string & {});

export const xAmzTargetListEventSourcesSchema: EnumSchema<XAmzTargetListEventSources> =
  s.enumOf<XAmzTargetListEventSources>(XAmzTargetListEventSources);
