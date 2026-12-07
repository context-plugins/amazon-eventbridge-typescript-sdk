import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionQueryStringParameter = {
  /** The key for a query string parameter. */
  key?: string;
  /** The value associated with the key for the query string parameter. */
  value?: string;
  /** Specifies whether the value is secret. */
  isValueSecret?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionQueryStringParameterSchema: Schema<ConnectionQueryStringParameter> =
  s.object<ConnectionQueryStringParameter>(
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
