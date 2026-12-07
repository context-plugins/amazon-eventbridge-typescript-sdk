import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of authorization specified for the connection. */
export const AuthorizationTypeDescribeConnectionResponse = {
  Basic: "BASIC",
  OauthClientCredentials: "OAUTH_CLIENT_CREDENTIALS",
  ApiKey: "API_KEY",
} as const;
export type AuthorizationTypeDescribeConnectionResponse =
  | (typeof AuthorizationTypeDescribeConnectionResponse)[keyof typeof AuthorizationTypeDescribeConnectionResponse]
  | (string & {});

export const authorizationTypeDescribeConnectionResponseSchema: EnumSchema<AuthorizationTypeDescribeConnectionResponse> =
  s.enumOf<AuthorizationTypeDescribeConnectionResponse>(AuthorizationTypeDescribeConnectionResponse);
