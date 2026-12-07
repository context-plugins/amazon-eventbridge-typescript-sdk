import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListArchives = {
  AwsEventsListArchives: "AWSEvents.ListArchives",
} as const;
export type XAmzTargetListArchives =
  | (typeof XAmzTargetListArchives)[keyof typeof XAmzTargetListArchives]
  | (string & {});

export const xAmzTargetListArchivesSchema: EnumSchema<XAmzTargetListArchives> =
  s.enumOf<XAmzTargetListArchives>(XAmzTargetListArchives);
