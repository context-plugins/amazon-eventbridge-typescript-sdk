import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the connection that was created by the request. */
export const ConnectionStateCreateConnectionResponse = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Authorized: "AUTHORIZED",
  Deauthorized: "DEAUTHORIZED",
  Authorizing: "AUTHORIZING",
  Deauthorizing: "DEAUTHORIZING",
  Active: "ACTIVE",
  FailedConnectivity: "FAILED_CONNECTIVITY",
} as const;
export type ConnectionStateCreateConnectionResponse =
  | (typeof ConnectionStateCreateConnectionResponse)[keyof typeof ConnectionStateCreateConnectionResponse]
  | (string & {});

export const connectionStateCreateConnectionResponseSchema: EnumSchema<ConnectionStateCreateConnectionResponse> =
  s.enumOf<ConnectionStateCreateConnectionResponse>(ConnectionStateCreateConnectionResponse);
