import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonEventBridgeOperationsApiSchema,
  type StateAmazonEventBridgeOperationsApi,
} from "./state-amazon-event-bridge-operations-api.js";

export type DescribeEventSourceResponse = {
  /** The ARN of the partner event source. */
  arn?: string;
  /** The name of the SaaS partner that created the event source. */
  createdBy?: string;
  /** The date and time that the event source was created. */
  creationTime?: Date;
  /**
   * The date and time that the event source will expire if you do not create a matching event bus.
   */
  expirationTime?: Date;
  /** The name of the partner event source. */
  name?: string;
  /**
   * The state of the event source. If it is ACTIVE, you have already created a matching event bus
   * for this event source, and that event bus is active. If it is PENDING, either you haven't yet
   * created a matching event bus, or that event bus is deactivated. If it is DELETED, you have
   * created a matching event bus, but the event source has since been deleted.
   */
  state?: StateAmazonEventBridgeOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventSourceResponseSchema: Schema<DescribeEventSourceResponse> =
  s.object<DescribeEventSourceResponse>(
    {
      arn: s.optional(s.string()),
      createdBy: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      expirationTime: s.optional(s.dateTime()),
      name: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonEventBridgeOperationsApiSchema)),
      _keysMap: {
        arn: "Arn",
        createdBy: "CreatedBy",
        creationTime: "CreationTime",
        expirationTime: "ExpirationTime",
        name: "Name",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
