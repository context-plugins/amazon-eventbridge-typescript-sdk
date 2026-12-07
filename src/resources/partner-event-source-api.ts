import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEventBridgePartnerEventSourceApiSchema,
  type XAmzTargetAmazonEventBridgePartnerEventSourceApi,
} from "../models/xamz-target-amazon-event-bridge-partner-event-source-api.js";
import {
  xAmzTargetDeletePartnerEventSourceSchema,
  type XAmzTargetDeletePartnerEventSource,
} from "../models/xamz-target-delete-partner-event-source.js";
import {
  xAmzTargetDescribePartnerEventSourceSchema,
  type XAmzTargetDescribePartnerEventSource,
} from "../models/xamz-target-describe-partner-event-source.js";
import {
  xAmzTargetListPartnerEventSourcesSchema,
  type XAmzTargetListPartnerEventSources,
} from "../models/xamz-target-list-partner-event-sources.js";
import type { Servers } from "../servers.js";

export class PartnerEventSourceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Partner Event Source
   *
   * @remarks
   * Called by an SaaS partner to create a partner event source. This operation is not used by
   * Amazon Web Services customers. Each partner event source can be used by one Amazon Web Services
   * account to create a matching partner event bus in that Amazon Web Services account. A SaaS
   * partner must create one partner event source for each Amazon Web Services account that wants to
   * receive those event types. A partner event source creates events based on resources within the
   * SaaS partner's service or application. An Amazon Web Services account that creates a partner
   * event bus that matches the partner event source can use that event bus to receive events from
   * the partner, and then process them using Amazon Web Services Events rules and targets. Partner
   * event source names follow this format: partner_name/event_namespace/event_name partner_name is
   * determined during partner registration, and identifies the partner to Amazon Web Services
   * customers. event_namespace is determined by the partner, and is a way for the partner to
   * categorize their events. event_name is determined by the partner, and should uniquely identify
   * an event-generating resource within the partner system. The event_name must be un
   *
   * @returns Success
   *
   * @throws {@link PartnerEventSourceApi.CreatePartnerEventSourceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPartnerEventSource(
    request: PartnerEventSourceApi.CreatePartnerEventSourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PartnerEventSourceApi.CreatePartnerEventSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePartnerEventSource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEventBridgePartnerEventSourceApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PartnerEventSourceApi.CreatePartnerEventSourceError,
      },
      options,
    );
  }

  /**
   * Delete Partner Event Source
   *
   * @remarks
   * This operation is used by SaaS partners to delete a partner event source. This operation is not
   * used by Amazon Web Services customers. When you delete an event source, the status of the
   * corresponding partner event bus in the Amazon Web Services customer account becomes DELETED.
   *
   * @returns Success
   *
   * @throws {@link PartnerEventSourceApi.DeletePartnerEventSourceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePartnerEventSource(
    request: PartnerEventSourceApi.DeletePartnerEventSourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PartnerEventSourceApi.DeletePartnerEventSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePartnerEventSource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeletePartnerEventSourceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PartnerEventSourceApi.DeletePartnerEventSourceError,
      },
      options,
    );
  }

  /**
   * Describe Partner Event Source
   *
   * @remarks
   * An SaaS partner can use this operation to list details about a partner event source that they
   * have created. Amazon Web Services customers do not use this operation. Instead, Amazon Web
   * Services customers can use DescribeEventSource to see details about a partner event source that
   * is shared with them.
   *
   * @returns Success
   *
   * @throws {@link PartnerEventSourceApi.DescribePartnerEventSourceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePartnerEventSource(
    request: PartnerEventSourceApi.DescribePartnerEventSourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PartnerEventSourceApi.DescribePartnerEventSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePartnerEventSource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribePartnerEventSourceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PartnerEventSourceApi.DescribePartnerEventSourceError,
      },
      options,
    );
  }

  /**
   * List Partner Event Sources
   *
   * @remarks
   * An SaaS partner can use this operation to list all the partner event source names that they
   * have created. This operation is not used by Amazon Web Services customers.
   *
   * @returns Success
   *
   * @throws {@link PartnerEventSourceApi.ListPartnerEventSourcesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPartnerEventSources(
    request: PartnerEventSourceApi.ListPartnerEventSourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PartnerEventSourceApi.ListPartnerEventSourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPartnerEventSources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListPartnerEventSourcesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PartnerEventSourceApi.ListPartnerEventSourcesError,
      },
      options,
    );
  }
}

export namespace PartnerEventSourceApi {
  export type CreatePartnerEventSourceRequestParams = {
    xAmzTarget: XAmzTargetAmazonEventBridgePartnerEventSourceApi;
  };

  export class CreatePartnerEventSourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePartnerEventSourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeletePartnerEventSourceRequestParams = {
    xAmzTarget: XAmzTargetDeletePartnerEventSource;
  };

  export class DeletePartnerEventSourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeletePartnerEventSourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribePartnerEventSourceRequestParams = {
    xAmzTarget: XAmzTargetDescribePartnerEventSource;
  };

  export class DescribePartnerEventSourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribePartnerEventSourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPartnerEventSourcesRequestParams = {
    xAmzTarget: XAmzTargetListPartnerEventSources;
  };

  export class ListPartnerEventSourcesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPartnerEventSourcesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
