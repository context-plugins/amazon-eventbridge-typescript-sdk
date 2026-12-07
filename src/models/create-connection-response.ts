import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionStateCreateConnectionResponseSchema,
  type ConnectionStateCreateConnectionResponse,
} from "./connection-state-create-connection-response.js";

export type CreateConnectionResponse = {
  /** The ARN of the connection that was created by the request. */
  connectionArn?: string;
  /** The state of the connection that was created by the request. */
  connectionState?: ConnectionStateCreateConnectionResponse;
  /** A time stamp for the time that the connection was created. */
  creationTime?: Date;
  /** A time stamp for the time that the connection was last updated. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConnectionResponseSchema: Schema<CreateConnectionResponse> =
  s.object<CreateConnectionResponse>(
    {
      connectionArn: s.optional(s.string()),
      connectionState: s.optional(s.lazy(() => connectionStateCreateConnectionResponseSchema)),
      creationTime: s.optional(s.dateTime()),
      lastModifiedTime: s.optional(s.dateTime()),
      _keysMap: {
        connectionArn: "ConnectionArn",
        connectionState: "ConnectionState",
        creationTime: "CreationTime",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
