import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEventBridgeEventBusApiSchema,
  type XAmzTargetAmazonEventBridgeEventBusApi,
} from "../models/xamz-target-amazon-event-bridge-event-bus-api.js";
import {
  xAmzTargetDeleteEventBusSchema,
  type XAmzTargetDeleteEventBus,
} from "../models/xamz-target-delete-event-bus.js";
import {
  xAmzTargetDescribeEventBusSchema,
  type XAmzTargetDescribeEventBus,
} from "../models/xamz-target-describe-event-bus.js";
import {
  xAmzTargetUpdateEventBusSchema,
  type XAmzTargetUpdateEventBus,
} from "../models/xamz-target-update-event-bus.js";
import type { Servers } from "../servers.js";

export class EventBusApi {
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
   * @throws {@link EventBusApi.CreateEventBusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEventBus(
    request: EventBusApi.CreateEventBusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventBusApi.CreateEventBusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateEventBus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEventBridgeEventBusApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventBusApi.CreateEventBusError,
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
   * @throws {@link EventBusApi.DeleteEventBusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEventBus(
    request: EventBusApi.DeleteEventBusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventBusApi.DeleteEventBusError> {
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
        errorFactory: EventBusApi.DeleteEventBusError,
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
   * @throws {@link EventBusApi.DescribeEventBusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventBus(
    request: EventBusApi.DescribeEventBusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventBusApi.DescribeEventBusError> {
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
        errorFactory: EventBusApi.DescribeEventBusError,
      },
      options,
    );
  }

  /**
   * Update Event Bus
   *
   * @remarks
   * Updates the specified event bus.
   *
   * @returns Success
   *
   * @throws {@link EventBusApi.UpdateEventBusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEventBus(
    request: EventBusApi.UpdateEventBusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventBusApi.UpdateEventBusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateEventBus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateEventBusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventBusApi.UpdateEventBusError,
      },
      options,
    );
  }
}

export namespace EventBusApi {
  export type CreateEventBusRequestParams = {
    xAmzTarget: XAmzTargetAmazonEventBridgeEventBusApi;
  };

  export class CreateEventBusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventBusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEventBusRequestParams = {
    xAmzTarget: XAmzTargetDeleteEventBus;
  };

  export class DeleteEventBusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventBusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventBusRequestParams = {
    xAmzTarget: XAmzTargetDescribeEventBus;
  };

  export class DescribeEventBusError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventBusError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateEventBusRequestParams = {
    xAmzTarget: XAmzTargetUpdateEventBus;
  };

  export class UpdateEventBusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventBusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
