import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEndpointRequest = {
  /**
   * The name of the endpoint you want to delete. For example,
   * "Name":"us-east-2-custom_bus_A-endpoint"..
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEndpointRequestSchema: Schema<DeleteEndpointRequest> = s.object<DeleteEndpointRequest>(
  {
    name: s.string(),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
