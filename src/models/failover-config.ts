import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { primarySchema, type Primary } from "./primary.js";
import { secondarySchema, type Secondary } from "./secondary.js";

export type FailoverConfig = {
  primary: Primary;
  secondary: Secondary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failoverConfigSchema: Schema<FailoverConfig> = s.object<FailoverConfig>(
  {
    primary: primarySchema,
    secondary: secondarySchema,
    _keysMap: {
      primary: "Primary",
      secondary: "Secondary",
    },
  },
  { additionalProperties: s.json() },
);
