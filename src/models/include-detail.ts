import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether EventBridge include detailed event information in the records it generates. Detailed data
 * can be useful for troubleshooting and debugging. This information includes details of the event
 * itself, as well as target details. For more information, see Including detail data in event bus
 * logs in the EventBridge User Guide.
 */
export const IncludeDetail = {
  None: "NONE",
  Full: "FULL",
} as const;
export type IncludeDetail = (typeof IncludeDetail)[keyof typeof IncludeDetail] | (string & {});

export const includeDetailSchema: EnumSchema<IncludeDetail> = s.enumOf<IncludeDetail>(IncludeDetail);
