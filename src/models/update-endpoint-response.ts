import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointEventBusSchema, type EndpointEventBus } from "./endpoint-event-bus.js";
import { replicationConfigSchema, type ReplicationConfig } from "./replication-config.js";
import { routingConfigSchema, type RoutingConfig } from "./routing-config.js";
import {
  stateUpdateEndpointResponseSchema,
  type StateUpdateEndpointResponse,
} from "./state-update-endpoint-response.js";

export type UpdateEndpointResponse = {
  /** The name of the endpoint you updated in this request. */
  name?: string;
  /** The ARN of the endpoint you updated in this request. */
  arn?: string;
  routingConfig?: RoutingConfig;
  replicationConfig?: ReplicationConfig;
  /** The event buses used for replication for the endpoint you updated in this request. */
  eventBuses?: EndpointEventBus[];
  /** The ARN of the role used by event replication for the endpoint you updated in this request. */
  roleArn?: string;
  /** The ID of the endpoint you updated in this request. */
  endpointId?: string;
  /** The URL of the endpoint you updated in this request. */
  endpointUrl?: string;
  /** The state of the endpoint you updated in this request. */
  state?: StateUpdateEndpointResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEndpointResponseSchema: Schema<UpdateEndpointResponse> = s.object<UpdateEndpointResponse>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    routingConfig: s.optional(s.lazy(() => routingConfigSchema)),
    replicationConfig: s.optional(s.lazy(() => replicationConfigSchema)),
    eventBuses: s.optional(s.array(s.lazy(() => endpointEventBusSchema))),
    roleArn: s.optional(s.string()),
    endpointId: s.optional(s.string()),
    endpointUrl: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateUpdateEndpointResponseSchema)),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      routingConfig: "RoutingConfig",
      replicationConfig: "ReplicationConfig",
      eventBuses: "EventBuses",
      roleArn: "RoleArn",
      endpointId: "EndpointId",
      endpointUrl: "EndpointUrl",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
