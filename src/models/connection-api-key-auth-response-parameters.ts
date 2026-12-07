import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionApiKeyAuthResponseParameters = {
  /** The name of the header to use for the APIKeyValue used for authorization. */
  apiKeyName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionApiKeyAuthResponseParametersSchema: Schema<ConnectionApiKeyAuthResponseParameters> =
  s.object<ConnectionApiKeyAuthResponseParameters>(
    {
      apiKeyName: s.optional(s.string()),
      _keysMap: {
        apiKeyName: "ApiKeyName",
      },
    },
    { additionalProperties: s.json() },
  );
