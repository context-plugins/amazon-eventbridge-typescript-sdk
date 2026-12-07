import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizationTypeSchema, type AuthorizationType } from "./authorization-type.js";
import { connectionStateSchema, type ConnectionState } from "./connection-state.js";

export type Connection = {
  /** The ARN of the connection. */
  connectionArn?: string;
  /** The name of the connection. */
  name?: string;
  /** The state of the connection. */
  connectionState?: ConnectionState;
  /** The reason that the connection is in the connection state. */
  stateReason?: string;
  /**
   * The authorization type specified for the connection. OAUTH tokens are refreshed when a 401 or
   * 407 response is returned.
   */
  authorizationType?: AuthorizationType;
  /** A time stamp for the time that the connection was created. */
  creationTime?: Date;
  /** A time stamp for the time that the connection was last modified. */
  lastModifiedTime?: Date;
  /** A time stamp for the time that the connection was last authorized. */
  lastAuthorizedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionSchema: Schema<Connection> = s.object<Connection>(
  {
    connectionArn: s.optional(s.string()),
    name: s.optional(s.string()),
    connectionState: s.optional(s.lazy(() => connectionStateSchema)),
    stateReason: s.optional(s.string()),
    authorizationType: s.optional(s.lazy(() => authorizationTypeSchema)),
    creationTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    lastAuthorizedTime: s.optional(s.dateTime()),
    _keysMap: {
      connectionArn: "ConnectionArn",
      name: "Name",
      connectionState: "ConnectionState",
      stateReason: "StateReason",
      authorizationType: "AuthorizationType",
      creationTime: "CreationTime",
      lastModifiedTime: "LastModifiedTime",
      lastAuthorizedTime: "LastAuthorizedTime",
    },
  },
  { additionalProperties: s.json() },
);
