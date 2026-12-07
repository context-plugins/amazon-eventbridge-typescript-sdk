import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiDestinationStateUpdateApiDestinationResponseSchema,
  type ApiDestinationStateUpdateApiDestinationResponse,
} from "./api-destination-state-update-api-destination-response.js";

export type UpdateApiDestinationResponse = {
  /** The ARN of the API destination that was updated. */
  apiDestinationArn?: string;
  /** The state of the API destination that was updated. */
  apiDestinationState?: ApiDestinationStateUpdateApiDestinationResponse;
  /** A time stamp for the time that the API destination was created. */
  creationTime?: Date;
  /** A time stamp for the time that the API destination was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApiDestinationResponseSchema: Schema<UpdateApiDestinationResponse> =
  s.object<UpdateApiDestinationResponse>(
    {
      apiDestinationArn: s.optional(s.string()),
      apiDestinationState: s.optional(s.lazy(() => apiDestinationStateUpdateApiDestinationResponseSchema)),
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
