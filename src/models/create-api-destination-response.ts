import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiDestinationStateCreateApiDestinationResponseSchema,
  type ApiDestinationStateCreateApiDestinationResponse,
} from "./api-destination-state-create-api-destination-response.js";

export type CreateApiDestinationResponse = {
  /** The ARN of the API destination that was created by the request. */
  apiDestinationArn?: string;
  /** The state of the API destination that was created by the request. */
  apiDestinationState?: ApiDestinationStateCreateApiDestinationResponse;
  /** A time stamp indicating the time that the API destination was created. */
  creationTime?: Date;
  /** A time stamp indicating the time that the API destination was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApiDestinationResponseSchema: Schema<CreateApiDestinationResponse> =
  s.object<CreateApiDestinationResponse>(
    {
      apiDestinationArn: s.optional(s.string()),
      apiDestinationState: s.optional(s.lazy(() => apiDestinationStateCreateApiDestinationResponseSchema)),
      creationTime: s.optional(s.dateTime()),
      lastModifiedTime: s.optional(s.dateTime()),
      _keysMap: {
        apiDestinationArn: "ApiDestinationArn",
        apiDestinationState: "ApiDestinationState",
        creationTime: "CreationTime",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
