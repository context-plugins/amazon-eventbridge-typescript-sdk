import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the endpoint you asked for information about. */
export const StateDescribeEndpointResponse = {
  Active: "ACTIVE",
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StateDescribeEndpointResponse =
  | (typeof StateDescribeEndpointResponse)[keyof typeof StateDescribeEndpointResponse]
  | (string & {});

export const stateDescribeEndpointResponseSchema: EnumSchema<StateDescribeEndpointResponse> =
  s.enumOf<StateDescribeEndpointResponse>(StateDescribeEndpointResponse);
