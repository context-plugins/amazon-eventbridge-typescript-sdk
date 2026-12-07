import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EndpointEventBus = {
  /** The ARN of the event bus the endpoint is associated with. */
  eventBusArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointEventBusSchema: Schema<EndpointEventBus> = s.object<EndpointEventBus>(
  {
    eventBusArn: s.string(),
    _keysMap: {
      eventBusArn: "EventBusArn",
    },
  },
  { additionalProperties: s.json() },
);
