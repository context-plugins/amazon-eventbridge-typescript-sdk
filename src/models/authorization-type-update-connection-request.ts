import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of authorization to use for the connection. */
export const AuthorizationTypeUpdateConnectionRequest = {
  Basic: "BASIC",
  OauthClientCredentials: "OAUTH_CLIENT_CREDENTIALS",
  ApiKey: "API_KEY",
} as const;
export type AuthorizationTypeUpdateConnectionRequest =
  | (typeof AuthorizationTypeUpdateConnectionRequest)[keyof typeof AuthorizationTypeUpdateConnectionRequest]
  | (string & {});

export const authorizationTypeUpdateConnectionRequestSchema: EnumSchema<AuthorizationTypeUpdateConnectionRequest> =
  s.enumOf<AuthorizationTypeUpdateConnectionRequest>(AuthorizationTypeUpdateConnectionRequest);
