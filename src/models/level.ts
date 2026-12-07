import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The level of logging detail to include. This applies to all log destinations for the event bus.
 * For more information, see Specifying event bus log level in the EventBridge User Guide.
 */
export const Level = {
  Off: "OFF",
  Error: "ERROR",
  Info: "INFO",
  Trace: "TRACE",
} as const;
export type Level = (typeof Level)[keyof typeof Level] | (string & {});

export const levelSchema: EnumSchema<Level> = s.enumOf<Level>(Level);
