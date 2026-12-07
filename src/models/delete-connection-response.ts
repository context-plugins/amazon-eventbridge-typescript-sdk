import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionStateDeleteConnectionResponseSchema,
  type ConnectionStateDeleteConnectionResponse,
} from "./connection-state-delete-connection-response.js";

export type DeleteConnectionResponse = {
  /** The ARN of the connection that was deleted. */
  connectionArn?: string;
  /** The state of the connection before it was deleted. */
  connectionState?: ConnectionStateDeleteConnectionResponse;
  /** A time stamp for the time that the connection was created. */
  creationTime?: Date;
  /** A time stamp for the time that the connection was last modified before it was deleted. */
  lastModifiedTime?: Date;
  /** A time stamp for the time that the connection was last authorized before it wa deleted. */
  lastAuthorizedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConnectionResponseSchema: Schema<DeleteConnectionResponse> =
  s.object<DeleteConnectionResponse>(
    {
      connectionArn: s.optional(s.string()),
      connectionState: s.optional(s.lazy(() => connectionStateDeleteConnectionResponseSchema)),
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
