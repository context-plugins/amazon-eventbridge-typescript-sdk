import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the endpoint you updated in this request. */
export const StateUpdateEndpointResponse = {
  Active: "ACTIVE",
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StateUpdateEndpointResponse =
  | (typeof StateUpdateEndpointResponse)[keyof typeof StateUpdateEndpointResponse]
  | (string & {});

export const stateUpdateEndpointResponseSchema: EnumSchema<StateUpdateEndpointResponse> =
  s.enumOf<StateUpdateEndpointResponse>(StateUpdateEndpointResponse);
