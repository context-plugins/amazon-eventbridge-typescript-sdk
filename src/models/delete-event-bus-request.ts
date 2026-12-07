import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEventBusRequest = {
  /** The name of the event bus to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEventBusRequestSchema: Schema<DeleteEventBusRequest> = s.object<DeleteEventBusRequest>(
  {
    name: s.string(),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
