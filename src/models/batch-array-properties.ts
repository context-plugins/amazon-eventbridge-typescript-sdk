import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchArrayProperties = {
  /**
   * The size of the array, if this is an array batch job. Valid values are integers between 2 and
   * 10,000.
   */
  size?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchArrayPropertiesSchema: Schema<BatchArrayProperties> = s.object<BatchArrayProperties>(
  {
    size: s.optional(s.int()),
    _keysMap: {
      size: "Size",
    },
  },
  { additionalProperties: s.json() },
);
