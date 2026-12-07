import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the endpoint that was created by this request. */
export const StateCreateEndpointResponse = {
  Active: "ACTIVE",
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StateCreateEndpointResponse =
  | (typeof StateCreateEndpointResponse)[keyof typeof StateCreateEndpointResponse]
  | (string & {});

export const stateCreateEndpointResponseSchema: EnumSchema<StateCreateEndpointResponse> =
  s.enumOf<StateCreateEndpointResponse>(StateCreateEndpointResponse);
