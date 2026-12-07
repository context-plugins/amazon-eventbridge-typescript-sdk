import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventBus = {
  /** The name of the event bus. */
  name?: string;
  /** The ARN of the event bus. */
  arn?: string;
  /** The event bus description. */
  description?: string;
  /**
   * The permissions policy of the event bus, describing which other Amazon Web Services accounts
   * can write events to this event bus.
   */
  policy?: string;
  /** The time the event bus was created. */
  creationTime?: Date;
  /** The time the event bus was last modified. */
  lastModifiedTime?: Date;
  /**
   * If the event bus was created on behalf of your account by an Amazon Web Services service, this
   * field displays the principal name of the service that created the event bus.
   */
  managedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventBusSchema: Schema<EventBus> = s.object<EventBus>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    description: s.optional(s.string()),
    policy: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    managedBy: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      description: "Description",
      policy: "Policy",
      creationTime: "CreationTime",
      lastModifiedTime: "LastModifiedTime",
      managedBy: "ManagedBy",
    },
  },
  { additionalProperties: s.json() },
);
