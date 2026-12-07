import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointEventBusSchema, type EndpointEventBus } from "./endpoint-event-bus.js";
import { replicationConfigSchema, type ReplicationConfig } from "./replication-config.js";
import { routingConfigSchema, type RoutingConfig } from "./routing-config.js";

export type UpdateEndpointRequest = {
  /** The name of the endpoint you want to update. */
  name: string;
  /** A description for the endpoint. */
  description?: string;
  routingConfig?: RoutingConfig;
  replicationConfig?: ReplicationConfig;
  /** Define event buses used for replication. */
  eventBuses?: EndpointEventBus[];
  /** The ARN of the role used by event replication for this request. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEndpointRequestSchema: Schema<UpdateEndpointRequest> = s.object<UpdateEndpointRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    routingConfig: s.optional(s.lazy(() => routingConfigSchema)),
    replicationConfig: s.optional(s.lazy(() => replicationConfigSchema)),
    eventBuses: s.optional(s.array(s.lazy(() => endpointEventBusSchema))),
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
