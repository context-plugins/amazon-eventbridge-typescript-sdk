import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionBodyParameter = {
  /** The key for the parameter. */
  key?: string;
  /** The value associated with the key. */
  value?: string;
  /** Specifies whether the value is secret. */
  isValueSecret?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionBodyParameterSchema: Schema<ConnectionBodyParameter> =
  s.object<ConnectionBodyParameter>(
    {
      key: s.optional(s.string()),
      value: s.optional(s.string()),
      isValueSecret: s.optional(s.boolean()),
      _keysMap: {
        key: "Key",
        value: "Value",
        isValueSecret: "IsValueSecret",
      },
    },
    { additionalProperties: s.json() },
  );
