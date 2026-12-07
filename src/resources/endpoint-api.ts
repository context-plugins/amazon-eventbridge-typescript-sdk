import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEventBridgeEndpointApiSchema,
  type XAmzTargetAmazonEventBridgeEndpointApi,
} from "../models/xamz-target-amazon-event-bridge-endpoint-api.js";
import {
  xAmzTargetDeleteEndpointSchema,
  type XAmzTargetDeleteEndpoint,
} from "../models/xamz-target-delete-endpoint.js";
import {
  xAmzTargetDescribeEndpointSchema,
  type XAmzTargetDescribeEndpoint,
} from "../models/xamz-target-describe-endpoint.js";
import {
  xAmzTargetListEndpointsSchema,
  type XAmzTargetListEndpoints,
} from "../models/xamz-target-list-endpoints.js";
import {
  xAmzTargetUpdateEndpointSchema,
  type XAmzTargetUpdateEndpoint,
} from "../models/xamz-target-update-endpoint.js";
import type { Servers } from "../servers.js";

export class EndpointApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Endpoint
   *
   * @remarks
   * Creates a global endpoint. Global endpoints improve your application's availability by making
   * it regional-fault tolerant. To do this, you define a primary and secondary Region with event
   * buses in each Region. You also create a Amazon Route 53 health check that will tell EventBridge
   * to route events to the secondary Region when an "unhealthy" state is encountered and events
   * will be routed back to the primary Region when the health check reports a "healthy" state.
   *
   * @returns Success
   *
   * @throws {@link EndpointApi.CreateEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEndpoint(
    request: EndpointApi.CreateEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EndpointApi.CreateEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEventBridgeEndpointApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EndpointApi.CreateEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Endpoint
   *
   * @remarks
   * Delete an existing global endpoint. For more information about global endpoints, see Making
   * applications Regional-fault tolerant with global endpoints and event replication in the Amazon
   * EventBridge User Guide .
   *
   * @returns Success
   *
   * @throws {@link EndpointApi.DeleteEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEndpoint(
    request: EndpointApi.DeleteEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EndpointApi.DeleteEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EndpointApi.DeleteEndpointError,
      },
      options,
    );
  }

  /**
   * Describe Endpoint
   *
   * @remarks
   * Get the information about an existing global endpoint. For more information about global
   * endpoints, see Making applications Regional-fault tolerant with global endpoints and event
   * replication in the Amazon EventBridge User Guide .
   *
   * @returns Success
   *
   * @throws {@link EndpointApi.DescribeEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEndpoint(
    request: EndpointApi.DescribeEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EndpointApi.DescribeEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EndpointApi.DescribeEndpointError,
      },
      options,
    );
  }

  /**
   * List Endpoints
   *
   * @remarks
   * List the global endpoints associated with this account. For more information about global
   * endpoints, see Making applications Regional-fault tolerant with global endpoints and event
   * replication in the Amazon EventBridge User Guide .
   *
   * @returns Success
   *
   * @throws {@link EndpointApi.ListEndpointsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEndpoints(
    request: EndpointApi.ListEndpointsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EndpointApi.ListEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEndpointsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EndpointApi.ListEndpointsError,
      },
      options,
    );
  }

  /**
   * Update Endpoint
   *
   * @remarks
   * Update an existing endpoint. For more information about global endpoints, see Making
   * applications Regional-fault tolerant with global endpoints and event replication in the Amazon
   * EventBridge User Guide .
   *
   * @returns Success
   *
   * @throws {@link EndpointApi.UpdateEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEndpoint(
    request: EndpointApi.UpdateEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EndpointApi.UpdateEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EndpointApi.UpdateEndpointError,
      },
      options,
    );
  }
}

export namespace EndpointApi {
  export type CreateEndpointRequestParams = {
    xAmzTarget: XAmzTargetAmazonEventBridgeEndpointApi;
  };

  export class CreateEndpointError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateEndpointError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEndpointRequestParams = {
    xAmzTarget: XAmzTargetDeleteEndpoint;
  };

  export class DeleteEndpointError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEndpointError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEndpointRequestParams = {
    xAmzTarget: XAmzTargetDescribeEndpoint;
  };

  export class DescribeEndpointError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEndpointError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListEndpointsRequestParams = {
    xAmzTarget: XAmzTargetListEndpoints;
  };

  export class ListEndpointsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListEndpointsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateEndpointRequestParams = {
    xAmzTarget: XAmzTargetUpdateEndpoint;
  };

  export class UpdateEndpointError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEndpointError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
