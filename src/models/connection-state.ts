import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the connection. */
export const ConnectionState = {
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
export type ConnectionState = (typeof ConnectionState)[keyof typeof ConnectionState] | (string & {});

export const connectionStateSchema: EnumSchema<ConnectionState> = s.enumOf<ConnectionState>(ConnectionState);
