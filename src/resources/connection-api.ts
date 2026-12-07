import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEventBridgeConnectionApiSchema,
  type XAmzTargetAmazonEventBridgeConnectionApi,
} from "../models/xamz-target-amazon-event-bridge-connection-api.js";
import {
  xAmzTargetDeleteConnectionSchema,
  type XAmzTargetDeleteConnection,
} from "../models/xamz-target-delete-connection.js";
import {
  xAmzTargetDescribeConnectionSchema,
  type XAmzTargetDescribeConnection,
} from "../models/xamz-target-describe-connection.js";
import {
  xAmzTargetListConnectionsSchema,
  type XAmzTargetListConnections,
} from "../models/xamz-target-list-connections.js";
import {
  xAmzTargetUpdateConnectionSchema,
  type XAmzTargetUpdateConnection,
} from "../models/xamz-target-update-connection.js";
import type { Servers } from "../servers.js";

export class ConnectionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Connection
   *
   * @remarks
   * Creates a connection. A connection defines the authorization type and credentials to use for
   * authorization with an API destination HTTP endpoint. For more information, see Connections for
   * endpoint targets in the Amazon EventBridge User Guide.
   *
   * @returns Success
   *
   * @throws {@link ConnectionApi.CreateConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createConnection(
    request: ConnectionApi.CreateConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ConnectionApi.CreateConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEventBridgeConnectionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ConnectionApi.CreateConnectionError,
      },
      options,
    );
  }

  /**
   * Delete Connection
   *
   * @remarks
   * Deletes a connection.
   *
   * @returns Success
   *
   * @throws {@link ConnectionApi.DeleteConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteConnection(
    request: ConnectionApi.DeleteConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ConnectionApi.DeleteConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteConnectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ConnectionApi.DeleteConnectionError,
      },
      options,
    );
  }

  /**
   * Describe Connection
   *
   * @remarks
   * Retrieves details about a connection.
   *
   * @returns Success
   *
   * @throws {@link ConnectionApi.DescribeConnectionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeConnection(
    request: ConnectionApi.DescribeConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ConnectionApi.DescribeConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeConnectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ConnectionApi.DescribeConnectionError,
      },
      options,
    );
  }

  /**
   * List Connections
   *
   * @remarks
   * Retrieves a list of connections from the account.
   *
   * @returns Success
   *
   * @throws {@link ConnectionApi.ListConnectionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listConnections(
    request: ConnectionApi.ListConnectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ConnectionApi.ListConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListConnectionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ConnectionApi.ListConnectionsError,
      },
      options,
    );
  }

  /**
   * Update Connection
   *
   * @remarks
   * Updates settings for a connection.
   *
   * @returns Success
   *
   * @throws {@link ConnectionApi.UpdateConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConnection(
    request: ConnectionApi.UpdateConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ConnectionApi.UpdateConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateConnectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ConnectionApi.UpdateConnectionError,
      },
      options,
    );
  }
}

export namespace ConnectionApi {
  export type CreateConnectionRequestParams = {
    xAmzTarget: XAmzTargetAmazonEventBridgeConnectionApi;
  };

  export class CreateConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteConnectionRequestParams = {
    xAmzTarget: XAmzTargetDeleteConnection;
  };

  export class DeleteConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConnectionRequestParams = {
    xAmzTarget: XAmzTargetDescribeConnection;
  };

  export class DescribeConnectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConnectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListConnectionsRequestParams = {
    xAmzTarget: XAmzTargetListConnections;
  };

  export class ListConnectionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListConnectionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateConnectionRequestParams = {
    xAmzTarget: XAmzTargetUpdateConnection;
  };

  export class UpdateConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
