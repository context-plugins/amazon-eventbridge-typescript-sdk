import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeDetailSchema, type IncludeDetail } from "./include-detail.js";
import { levelSchema, type Level } from "./level.js";

export type LogConfig = {
  /**
   * Whether EventBridge include detailed event information in the records it generates. Detailed
   * data can be useful for troubleshooting and debugging. This information includes details of the
   * event itself, as well as target details. For more information, see Including detail data in
   * event bus logs in the EventBridge User Guide.
   */
  includeDetail?: IncludeDetail;
  /**
   * The level of logging detail to include. This applies to all log destinations for the event bus.
   * For more information, see Specifying event bus log level in the EventBridge User Guide.
   */
  level?: Level;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logConfigSchema: Schema<LogConfig> = s.object<LogConfig>(
  {
    includeDetail: s.optional(s.lazy(() => includeDetailSchema)),
    level: s.optional(s.lazy(() => levelSchema)),
    _keysMap: {
      includeDetail: "IncludeDetail",
      level: "Level",
    },
  },
  { additionalProperties: s.json() },
);
