import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointEventBusSchema, type EndpointEventBus } from "./endpoint-event-bus.js";
import { replicationConfigSchema, type ReplicationConfig } from "./replication-config.js";
import { routingConfigSchema, type RoutingConfig } from "./routing-config.js";
import {
  stateCreateEndpointResponseSchema,
  type StateCreateEndpointResponse,
} from "./state-create-endpoint-response.js";

export type CreateEndpointResponse = {
  /** The name of the endpoint that was created by this request. */
  name?: string;
  /** The ARN of the endpoint that was created by this request. */
  arn?: string;
  routingConfig?: RoutingConfig;
  replicationConfig?: ReplicationConfig;
  /** The event buses used by this request. */
  eventBuses?: EndpointEventBus[];
  /** The ARN of the role used by event replication for this request. */
  roleArn?: string;
  /** The state of the endpoint that was created by this request. */
  state?: StateCreateEndpointResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEndpointResponseSchema: Schema<CreateEndpointResponse> = s.object<CreateEndpointResponse>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    routingConfig: s.optional(s.lazy(() => routingConfigSchema)),
    replicationConfig: s.optional(s.lazy(() => replicationConfigSchema)),
    eventBuses: s.optional(s.array(s.lazy(() => endpointEventBusSchema))),
    roleArn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateCreateEndpointResponseSchema)),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      routingConfig: "RoutingConfig",
      replicationConfig: "ReplicationConfig",
      eventBuses: "EventBuses",
      roleArn: "RoleArn",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
