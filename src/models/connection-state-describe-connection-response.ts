import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the connection retrieved. */
export const ConnectionStateDescribeConnectionResponse = {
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
export type ConnectionStateDescribeConnectionResponse =
  | (typeof ConnectionStateDescribeConnectionResponse)[keyof typeof ConnectionStateDescribeConnectionResponse]
  | (string & {});

export const connectionStateDescribeConnectionResponseSchema: EnumSchema<ConnectionStateDescribeConnectionResponse> =
  s.enumOf<ConnectionStateDescribeConnectionResponse>(ConnectionStateDescribeConnectionResponse);
