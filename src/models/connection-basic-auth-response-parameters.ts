import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionBasicAuthResponseParameters = {
  /** The user name to use for Basic authorization. */
  username?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionBasicAuthResponseParametersSchema: Schema<ConnectionBasicAuthResponseParameters> =
  s.object<ConnectionBasicAuthResponseParameters>(
    {
      username: s.optional(s.string()),
      _keysMap: {
        username: "Username",
      },
    },
    { additionalProperties: s.json() },
  );
