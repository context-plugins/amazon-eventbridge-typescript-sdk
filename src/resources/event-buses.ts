import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEventBridgeEventBusesApiSchema,
  type XAmzTargetAmazonEventBridgeEventBusesApi,
} from "../models/xamz-target-amazon-event-bridge-event-buses-api.js";
import {
  xAmzTargetCreateEventBusSchema,
  type XAmzTargetCreateEventBus,
} from "../models/xamz-target-create-event-bus.js";
import {
  xAmzTargetDeleteEventBusSchema,
  type XAmzTargetDeleteEventBus,
} from "../models/xamz-target-delete-event-bus.js";
import {
  xAmzTargetDescribeEventBusSchema,
  type XAmzTargetDescribeEventBus,
} from "../models/xamz-target-describe-event-bus.js";
import type { Servers } from "../servers.js";

export class EventBuses {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Event Bus
   *
   * @remarks
   * Creates a new event bus within your account. This can be a custom event bus which you can use
   * to receive events from your custom applications and services, or it can be a partner event bus
   * which can be matched to a partner event source.
   *
   * @returns Success
   *
   * @throws {@link EventBuses.CreateEventBus2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEventBus2(
    request: EventBuses.CreateEventBus2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventBuses.CreateEventBus2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateEventBus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateEventBusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventBuses.CreateEventBus2Error,
      },
      options,
    );
  }

  /**
   * Delete Event Bus
   *
   * @remarks
   * Deletes the specified custom event bus or partner event bus. All rules associated with this
   * event bus need to be deleted. You can't delete your account's default event bus.
   *
   * @returns Success
   *
   * @throws {@link EventBuses.DeleteEventBus2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEventBus2(
    request: EventBuses.DeleteEventBus2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventBuses.DeleteEventBus2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEventBus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteEventBusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventBuses.DeleteEventBus2Error,
      },
      options,
    );
  }

  /**
   * Describe Event Bus
   *
   * @remarks
   * Displays details about an event bus in your account. This can include the external Amazon Web
   * Services accounts that are permitted to write events to your default event bus, and the
   * associated policy. For custom event buses and partner event buses, it displays the name, ARN,
   * policy, state, and creation time. To enable your account to receive events from other accounts
   * on its default event bus, use PutPermission. For more information about partner event buses,
   * see CreateEventBus.
   *
   * @returns Success
   *
   * @throws {@link EventBuses.DescribeEventBus2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventBus2(
    request: EventBuses.DescribeEventBus2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventBuses.DescribeEventBus2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEventBus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEventBusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventBuses.DescribeEventBus2Error,
      },
      options,
    );
  }

  /**
   * List Event Buses
   *
   * @remarks
   * Lists all the event buses in your account, including the default event bus, custom event buses,
   * and partner event buses.
   *
   * @returns Success
   *
   * @throws {@link EventBuses.ListEventBusesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEventBuses(
    request: EventBuses.ListEventBusesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventBuses.ListEventBusesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEventBuses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEventBridgeEventBusesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventBuses.ListEventBusesError,
      },
      options,
    );
  }
}

export namespace EventBuses {
  export type CreateEventBus2Request = {
    xAmzTarget: XAmzTargetCreateEventBus;
  };

  export class CreateEventBus2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventBus2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEventBus2Request = {
    xAmzTarget: XAmzTargetDeleteEventBus;
  };

  export class DeleteEventBus2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventBus2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventBus2Request = {
    xAmzTarget: XAmzTargetDescribeEventBus;
  };

  export class DescribeEventBus2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventBus2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListEventBusesRequestParams = {
    xAmzTarget: XAmzTargetAmazonEventBridgeEventBusesApi;
  };

  export class ListEventBusesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListEventBusesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
