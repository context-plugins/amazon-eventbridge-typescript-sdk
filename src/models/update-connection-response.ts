import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionStateUpdateConnectionResponseSchema,
  type ConnectionStateUpdateConnectionResponse,
} from "./connection-state-update-connection-response.js";

export type UpdateConnectionResponse = {
  /** The ARN of the connection that was updated. */
  connectionArn?: string;
  /** The state of the connection that was updated. */
  connectionState?: ConnectionStateUpdateConnectionResponse;
  /** A time stamp for the time that the connection was created. */
  creationTime?: Date;
  /** A time stamp for the time that the connection was last modified. */
  lastModifiedTime?: Date;
  /** A time stamp for the time that the connection was last authorized. */
  lastAuthorizedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectionResponseSchema: Schema<UpdateConnectionResponse> =
  s.object<UpdateConnectionResponse>(
    {
      connectionArn: s.optional(s.string()),
      connectionState: s.optional(s.lazy(() => connectionStateUpdateConnectionResponseSchema)),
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
