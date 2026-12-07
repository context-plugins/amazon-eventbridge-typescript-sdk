import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of authorization to use for the connection. OAUTH tokens are refreshed when a 401 or 407
 * response is returned.
 */
export const AuthorizationTypeCreateConnectionRequest = {
  Basic: "BASIC",
  OauthClientCredentials: "OAUTH_CLIENT_CREDENTIALS",
  ApiKey: "API_KEY",
} as const;
export type AuthorizationTypeCreateConnectionRequest =
  | (typeof AuthorizationTypeCreateConnectionRequest)[keyof typeof AuthorizationTypeCreateConnectionRequest]
  | (string & {});

export const authorizationTypeCreateConnectionRequestSchema: EnumSchema<AuthorizationTypeCreateConnectionRequest> =
  s.enumOf<AuthorizationTypeCreateConnectionRequest>(AuthorizationTypeCreateConnectionRequest);
