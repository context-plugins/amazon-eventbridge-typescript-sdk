import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the endpoint. */
export const StateEndpoint = {
  Active: "ACTIVE",
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StateEndpoint = (typeof StateEndpoint)[keyof typeof StateEndpoint] | (string & {});

export const stateEndpointSchema: EnumSchema<StateEndpoint> = s.enumOf<StateEndpoint>(StateEndpoint);
