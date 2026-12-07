import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteApiDestinationSchema,
  type XAmzTargetDeleteApiDestination,
} from "../models/xamz-target-delete-api-destination.js";
import {
  xAmzTargetDescribeApiDestinationSchema,
  type XAmzTargetDescribeApiDestination,
} from "../models/xamz-target-describe-api-destination.js";
import {
  xAmzTargetListApiDestinationsSchema,
  type XAmzTargetListApiDestinations,
} from "../models/xamz-target-list-api-destinations.js";
import {
  xAmzTargetUpdateApiDestinationSchema,
  type XAmzTargetUpdateApiDestination,
} from "../models/xamz-target-update-api-destination.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class ApiDestinationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Api Destination
   *
   * @remarks
   * Creates an API destination, which is an HTTP invocation endpoint configured as a target for
   * events. API destinations do not support private destinations, such as interface VPC endpoints.
   * For more information, see API destinations in the EventBridge User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiDestinationApi.CreateApiDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createApiDestination(
    request: ApiDestinationApi.CreateApiDestinationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiDestinationApi.CreateApiDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateApiDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiDestinationApi.CreateApiDestinationError,
      },
      options,
    );
  }

  /**
   * Delete Api Destination
   *
   * @remarks
   * Deletes the specified API destination.
   *
   * @returns Success
   *
   * @throws {@link ApiDestinationApi.DeleteApiDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteApiDestination(
    request: ApiDestinationApi.DeleteApiDestinationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiDestinationApi.DeleteApiDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteApiDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteApiDestinationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiDestinationApi.DeleteApiDestinationError,
      },
      options,
    );
  }

  /**
   * Describe Api Destination
   *
   * @remarks
   * Retrieves details about an API destination.
   *
   * @returns Success
   *
   * @throws {@link ApiDestinationApi.DescribeApiDestinationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeApiDestination(
    request: ApiDestinationApi.DescribeApiDestinationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiDestinationApi.DescribeApiDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeApiDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeApiDestinationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiDestinationApi.DescribeApiDestinationError,
      },
      options,
    );
  }

  /**
   * List Api Destinations
   *
   * @remarks
   * Retrieves a list of API destination in the account in the current Region.
   *
   * @returns Success
   *
   * @throws {@link ApiDestinationApi.ListApiDestinationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listApiDestinations(
    request: ApiDestinationApi.ListApiDestinationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiDestinationApi.ListApiDestinationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListApiDestinations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListApiDestinationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiDestinationApi.ListApiDestinationsError,
      },
      options,
    );
  }

  /**
   * Update Api Destination
   *
   * @remarks
   * Updates an API destination.
   *
   * @returns Success
   *
   * @throws {@link ApiDestinationApi.UpdateApiDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateApiDestination(
    request: ApiDestinationApi.UpdateApiDestinationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiDestinationApi.UpdateApiDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateApiDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateApiDestinationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiDestinationApi.UpdateApiDestinationError,
      },
      options,
    );
  }
}

export namespace ApiDestinationApi {
  export type CreateApiDestinationRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateApiDestinationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateApiDestinationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteApiDestinationRequestParams = {
    xAmzTarget: XAmzTargetDeleteApiDestination;
  };

  export class DeleteApiDestinationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApiDestinationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeApiDestinationRequestParams = {
    xAmzTarget: XAmzTargetDescribeApiDestination;
  };

  export class DescribeApiDestinationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeApiDestinationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListApiDestinationsRequestParams = {
    xAmzTarget: XAmzTargetListApiDestinations;
  };

  export class ListApiDestinationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListApiDestinationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateApiDestinationRequestParams = {
    xAmzTarget: XAmzTargetUpdateApiDestination;
  };

  export class UpdateApiDestinationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApiDestinationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
