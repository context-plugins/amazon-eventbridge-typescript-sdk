import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateConnectionOAuthClientRequestParameters = {
  /** The client ID to use for OAuth authorization. */
  clientId?: string;
  /** The client secret assciated with the client ID to use for OAuth authorization. */
  clientSecret?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectionOAuthClientRequestParametersSchema: Schema<UpdateConnectionOAuthClientRequestParameters> =
  s.object<UpdateConnectionOAuthClientRequestParameters>(
    {
      clientId: s.optional(s.string()),
      clientSecret: s.optional(s.string()),
      _keysMap: {
        clientId: "ClientID",
        clientSecret: "ClientSecret",
      },
    },
    { additionalProperties: s.json() },
  );
