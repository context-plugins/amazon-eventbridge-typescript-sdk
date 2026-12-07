import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the connection before it was deleted. */
export const ConnectionStateDeleteConnectionResponse = {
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
export type ConnectionStateDeleteConnectionResponse =
  | (typeof ConnectionStateDeleteConnectionResponse)[keyof typeof ConnectionStateDeleteConnectionResponse]
  | (string & {});

export const connectionStateDeleteConnectionResponseSchema: EnumSchema<ConnectionStateDeleteConnectionResponse> =
  s.enumOf<ConnectionStateDeleteConnectionResponse>(ConnectionStateDeleteConnectionResponse);
