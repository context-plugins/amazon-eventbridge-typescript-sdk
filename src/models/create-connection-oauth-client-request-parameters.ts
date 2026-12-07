import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateConnectionOAuthClientRequestParameters = {
  /** The client ID to use for OAuth authorization for the connection. */
  clientId: string;
  /**
   * The client secret associated with the client ID to use for OAuth authorization for the
   * connection.
   */
  clientSecret: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConnectionOAuthClientRequestParametersSchema: Schema<CreateConnectionOAuthClientRequestParameters> =
  s.object<CreateConnectionOAuthClientRequestParameters>(
    {
      clientId: s.string(),
      clientSecret: s.string(),
      _keysMap: {
        clientId: "ClientID",
        clientSecret: "ClientSecret",
      },
    },
    { additionalProperties: s.json() },
  );
