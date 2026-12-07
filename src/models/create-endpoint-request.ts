import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointEventBusSchema, type EndpointEventBus } from "./endpoint-event-bus.js";
import { replicationConfigSchema, type ReplicationConfig } from "./replication-config.js";
import { routingConfigSchema, type RoutingConfig } from "./routing-config.js";

export type CreateEndpointRequest = {
  /** The name of the global endpoint. For example, "Name":"us-east-2-custom_bus_A-endpoint". */
  name: string;
  /** A description of the global endpoint. */
  description?: string;
  routingConfig: RoutingConfig;
  replicationConfig?: ReplicationConfig;
  /** Define the event buses used. The names of the event buses must be identical in each Region. */
  eventBuses: EndpointEventBus[];
  /** The ARN of the role used for replication. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEndpointRequestSchema: Schema<CreateEndpointRequest> = s.object<CreateEndpointRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    routingConfig: routingConfigSchema,
    replicationConfig: s.optional(s.lazy(() => replicationConfigSchema)),
    eventBuses: s.array(s.lazy(() => endpointEventBusSchema)),
    roleArn: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      description: "Description",
      routingConfig: "RoutingConfig",
      replicationConfig: "ReplicationConfig",
      eventBuses: "EventBuses",
      roleArn: "RoleArn",
    },
  },
  { additionalProperties: s.json() },
);
