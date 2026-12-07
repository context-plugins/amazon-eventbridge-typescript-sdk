import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the connection that was updated. */
export const ConnectionStateUpdateConnectionResponse = {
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
export type ConnectionStateUpdateConnectionResponse =
  | (typeof ConnectionStateUpdateConnectionResponse)[keyof typeof ConnectionStateUpdateConnectionResponse]
  | (string & {});

export const connectionStateUpdateConnectionResponseSchema: EnumSchema<ConnectionStateUpdateConnectionResponse> =
  s.enumOf<ConnectionStateUpdateConnectionResponse>(ConnectionStateUpdateConnectionResponse);
