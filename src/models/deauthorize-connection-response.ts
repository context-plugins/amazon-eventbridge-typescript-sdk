import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionStateSchema, type ConnectionState } from "./connection-state.js";

export type DeauthorizeConnectionResponse = {
  /** The ARN of the connection that authorization was removed from. */
  connectionArn?: string;
  /** The state of the connection. */
  connectionState?: ConnectionState;
  /** A time stamp for the time that the connection was created. */
  creationTime?: Date;
  /** A time stamp for the time that the connection was last updated. */
  lastModifiedTime?: Date;
  /** A time stamp for the time that the connection was last authorized. */
  lastAuthorizedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deauthorizeConnectionResponseSchema: Schema<DeauthorizeConnectionResponse> =
  s.object<DeauthorizeConnectionResponse>(
    {
      connectionArn: s.optional(s.string()),
      connectionState: s.optional(s.lazy(() => connectionStateSchema)),
      creationTime: s.optional(s.dateTime()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastAuthorizedTime: s.optional(s.dateTime()),
      _keysMap: {
        connectionArn: "ConnectionArn",
        connectionState: "ConnectionState",
        creationTime: "CreationTime",
        lastModifiedTime: "LastModifiedTime",
        lastAuthorizedTime: "LastAuthorizedTime",
      },
    },
    { additionalProperties: s.json() },
  );
