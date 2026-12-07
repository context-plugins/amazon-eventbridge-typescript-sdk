import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointEventBusSchema, type EndpointEventBus } from "./endpoint-event-bus.js";
import { replicationConfigSchema, type ReplicationConfig } from "./replication-config.js";
import { routingConfigSchema, type RoutingConfig } from "./routing-config.js";
import { stateEndpointSchema, type StateEndpoint } from "./state-endpoint.js";

export type Endpoint = {
  /** The name of the endpoint. */
  name?: string;
  /** A description for the endpoint. */
  description?: string;
  /** The ARN of the endpoint. */
  arn?: string;
  routingConfig?: RoutingConfig;
  replicationConfig?: ReplicationConfig;
  /** The event buses being used by the endpoint. */
  eventBuses?: EndpointEventBus[];
  /** The ARN of the role used by event replication for the endpoint. */
  roleArn?: string;
  /**
   * The URL subdomain of the endpoint. For example, if the URL for Endpoint is
   * https://abcde.veo.endpoints.event.amazonaws.com, then the EndpointId is abcde.veo.
   */
  endpointId?: string;
  /** The URL of the endpoint. */
  endpointUrl?: string;
  /** The current state of the endpoint. */
  state?: StateEndpoint;
  /** The reason the endpoint is in its current state. */
  stateReason?: string;
  /** The time the endpoint was created. */
  creationTime?: Date;
  /** The last time the endpoint was modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointSchema: Schema<Endpoint> = s.object<Endpoint>(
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
    state: s.optional(s.lazy(() => stateEndpointSchema)),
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
