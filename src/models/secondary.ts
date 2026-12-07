import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Secondary = {
  /** Defines the secondary Region. */
  route: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secondarySchema: Schema<Secondary> = s.object<Secondary>(
  {
    route: s.string(),
    _keysMap: {
      route: "Route",
    },
  },
  { additionalProperties: s.json() },
);
