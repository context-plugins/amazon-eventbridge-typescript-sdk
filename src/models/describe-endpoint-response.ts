import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointEventBusSchema, type EndpointEventBus } from "./endpoint-event-bus.js";
import { replicationConfigSchema, type ReplicationConfig } from "./replication-config.js";
import { routingConfigSchema, type RoutingConfig } from "./routing-config.js";
import {
  stateDescribeEndpointResponseSchema,
  type StateDescribeEndpointResponse,
} from "./state-describe-endpoint-response.js";

export type DescribeEndpointResponse = {
  /** The name of the endpoint you asked for information about. */
  name?: string;
  /** The description of the endpoint you asked for information about. */
  description?: string;
  /** The ARN of the endpoint you asked for information about. */
  arn?: string;
  routingConfig?: RoutingConfig;
  replicationConfig?: ReplicationConfig;
  /** The event buses being used by the endpoint you asked for information about. */
  eventBuses?: EndpointEventBus[];
  /** The ARN of the role used by the endpoint you asked for information about. */
  roleArn?: string;
  /** The ID of the endpoint you asked for information about. */
  endpointId?: string;
  /** The URL of the endpoint you asked for information about. */
  endpointUrl?: string;
  /** The current state of the endpoint you asked for information about. */
  state?: StateDescribeEndpointResponse;
  /** The reason the endpoint you asked for information about is in its current state. */
  stateReason?: string;
  /** The time the endpoint you asked for information about was created. */
  creationTime?: Date;
  /** The last time the endpoint you asked for information about was modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEndpointResponseSchema: Schema<DescribeEndpointResponse> =
  s.object<DescribeEndpointResponse>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      arn: s.optional(s.string()),
      routingConfig: s.optional(s.lazy(() => routingConfigSchema)),
      replicationConfig: s.optional(s.lazy(() => replicationConfigSchema)),
      eventBuses: s.optional(s.array(s.lazy(() => endpointEventBusSchema))),
      roleArn: s.optional(s.string()),
      endpointId: s.optional(s.string()),
      endpointUrl: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateDescribeEndpointResponseSchema)),
      stateReason: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      lastModifiedTime: s.optional(s.dateTime()),
      _keysMap: {
        name: "Name",
        description: "Description",
        arn: "Arn",
        routingConfig: "RoutingConfig",
        replicationConfig: "ReplicationConfig",
        eventBuses: "EventBuses",
        roleArn: "RoleArn",
        endpointId: "EndpointId",
        endpointUrl: "EndpointUrl",
        state: "State",
        stateReason: "StateReason",
        creationTime: "CreationTime",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
