import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEventBridgeArchivesApiSchema,
  type XAmzTargetAmazonEventBridgeArchivesApi,
} from "../models/xamz-target-amazon-event-bridge-archives-api.js";
import {
  xAmzTargetDeleteArchiveSchema,
  type XAmzTargetDeleteArchive,
} from "../models/xamz-target-delete-archive.js";
import {
  xAmzTargetDescribeArchiveSchema,
  type XAmzTargetDescribeArchive,
} from "../models/xamz-target-describe-archive.js";
import {
  xAmzTargetListArchivesSchema,
  type XAmzTargetListArchives,
} from "../models/xamz-target-list-archives.js";
import {
  xAmzTargetUpdateArchiveSchema,
  type XAmzTargetUpdateArchive,
} from "../models/xamz-target-update-archive.js";
import type { Servers } from "../servers.js";

export class Archives {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Archive
   *
   * @remarks
   * Creates an archive of events with the specified settings. When you create an archive, incoming
   * events might not immediately start being sent to the archive. Allow a short period of time for
   * changes to take effect. If you do not specify a pattern to filter events sent to the archive,
   * all events are sent to the archive except replayed events. Replayed events are not sent to an
   * archive. If you have specified that EventBridge use a customer managed key for encrypting the
   * source event bus, we strongly recommend you also specify a customer managed key for any
   * archives for the event bus as well. For more information, see Encrypting archives in the Amazon
   * EventBridge User Guide.
   *
   * @returns Success
   *
   * @throws {@link Archives.CreateArchiveError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createArchive(
    request: Archives.CreateArchiveRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Archives.CreateArchiveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateArchive"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEventBridgeArchivesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Archives.CreateArchiveError,
      },
      options,
    );
  }

  /**
   * Delete Archive
   *
   * @remarks
   * Deletes the specified archive.
   *
   * @returns Success
   *
   * @throws {@link Archives.DeleteArchiveError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteArchive(
    request: Archives.DeleteArchiveRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Archives.DeleteArchiveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteArchive"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteArchiveSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Archives.DeleteArchiveError,
      },
      options,
    );
  }

  /**
   * Describe Archive
   *
   * @remarks
   * Retrieves details about an archive.
   *
   * @returns Success
   *
   * @throws {@link Archives.DescribeArchiveError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeArchive(
    request: Archives.DescribeArchiveRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Archives.DescribeArchiveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeArchive"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeArchiveSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Archives.DescribeArchiveError,
      },
      options,
    );
  }

  /**
   * List Archives
   *
   * @remarks
   * Lists your archives. You can either list all the archives or you can provide a prefix to match
   * to the archive names. Filter parameters are exclusive.
   *
   * @returns Success
   *
   * @throws {@link Archives.ListArchivesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listArchives(
    request: Archives.ListArchivesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Archives.ListArchivesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListArchives"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListArchivesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Archives.ListArchivesError,
      },
      options,
    );
  }

  /**
   * Update Archive
   *
   * @remarks
   * Updates the specified archive.
   *
   * @returns Success
   *
   * @throws {@link Archives.UpdateArchiveError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateArchive(
    request: Archives.UpdateArchiveRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Archives.UpdateArchiveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateArchive"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateArchiveSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Archives.UpdateArchiveError,
      },
      options,
    );
  }
}

export namespace Archives {
  export type CreateArchiveRequestParams = {
    xAmzTarget: XAmzTargetAmazonEventBridgeArchivesApi;
  };

  export class CreateArchiveError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateArchiveError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteArchiveRequestParams = {
    xAmzTarget: XAmzTargetDeleteArchive;
  };

  export class DeleteArchiveError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteArchiveError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeArchiveRequestParams = {
    xAmzTarget: XAmzTargetDescribeArchive;
  };

  export class DescribeArchiveError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeArchiveError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListArchivesRequestParams = {
    xAmzTarget: XAmzTargetListArchives;
  };

  export class ListArchivesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListArchivesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateArchiveRequestParams = {
    xAmzTarget: XAmzTargetUpdateArchive;
  };

  export class UpdateArchiveError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateArchiveError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
