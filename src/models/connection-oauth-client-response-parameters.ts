import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionOAuthClientResponseParameters = {
  /** The client ID associated with the response to the connection request. */
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionOAuthClientResponseParametersSchema: Schema<ConnectionOAuthClientResponseParameters> =
  s.object<ConnectionOAuthClientResponseParameters>(
    {
      clientId: s.optional(s.string()),
      _keysMap: {
        clientId: "ClientID",
      },
    },
    { additionalProperties: s.json() },
  );
