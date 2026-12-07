import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The authorization type specified for the connection. OAUTH tokens are refreshed when a 401 or 407
 * response is returned.
 */
export const AuthorizationType = {
  Basic: "BASIC",
  OauthClientCredentials: "OAUTH_CLIENT_CREDENTIALS",
  ApiKey: "API_KEY",
} as const;
export type AuthorizationType = (typeof AuthorizationType)[keyof typeof AuthorizationType] | (string & {});

export const authorizationTypeSchema: EnumSchema<AuthorizationType> =
  s.enumOf<AuthorizationType>(AuthorizationType);
