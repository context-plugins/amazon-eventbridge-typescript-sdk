import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateConnectionBasicAuthRequestParameters = {
  /** The user name to use for Basic authorization. */
  username?: string;
  /** The password associated with the user name to use for Basic authorization. */
  password?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectionBasicAuthRequestParametersSchema: Schema<UpdateConnectionBasicAuthRequestParameters> =
  s.object<UpdateConnectionBasicAuthRequestParameters>(
    {
      username: s.optional(s.string()),
      password: s.optional(s.string()),
      _keysMap: {
        username: "Username",
        password: "Password",
      },
    },
    { additionalProperties: s.json() },
  );
